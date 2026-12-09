from fastapi import HTTPException, Request
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models import Usuario
from app.schemas import InicioSesion, UsuarioActualizar, UsuarioCrear, UsuarioRespuesta
from app.seguridad import (cifrar_contrasena, limpiar_fallos, necesita_migrar, registrar_fallo,
                           segundos_de_bloqueo, verificar_contrasena)
from app.services import auditoria


def a_respuesta(usuario: Usuario) -> UsuarioRespuesta:
    return UsuarioRespuesta(
        id=usuario.id,
        nombre=usuario.nombre,
        usuario=usuario.usuario,
        correo=usuario.correo,
        rol=usuario.rol,
        estado=usuario.estado,
        total_imagenes=len(usuario.imagenes),
    )


def buscar(sesion: Session, usuario_id: int) -> Usuario:
    usuario = sesion.get(Usuario, usuario_id)
    if usuario is None:
        raise HTTPException(404, "El usuario no existe")
    return usuario


def revisar_correo(sesion: Session, correo: str, id_actual: int | None = None):
    otro = sesion.scalar(select(Usuario).where(Usuario.correo == correo))
    if otro is not None and otro.id != id_actual:
        raise HTTPException(409, "Ya existe una cuenta registrada con ese correo")


def revisar_usuario(sesion: Session, nombre_usuario: str, id_actual: int | None = None):
    otro = sesion.scalar(select(Usuario).where(Usuario.usuario == nombre_usuario))
    if otro is not None and otro.id != id_actual:
        raise HTTPException(409, "Ese nombre de usuario ya está en uso")


def listar(sesion: Session) -> list[Usuario]:
    return list(sesion.scalars(select(Usuario).order_by(Usuario.id)))


def crear(sesion: Session, datos: UsuarioCrear) -> Usuario:
    correo = datos.correo.lower()
    nombre_usuario = datos.usuario.lower()
    revisar_correo(sesion, correo)
    revisar_usuario(sesion, nombre_usuario)
    usuario = Usuario(
        nombre=datos.nombre,
        usuario=nombre_usuario,
        correo=correo,
        contrasena=cifrar_contrasena(datos.contrasena),
        rol=datos.rol,
        estado=datos.estado,
    )
    sesion.add(usuario)
    sesion.commit()
    sesion.refresh(usuario)
    return usuario


def actualizar(sesion: Session, usuario_id: int, datos: UsuarioActualizar) -> Usuario:
    usuario = buscar(sesion, usuario_id)
    if datos.correo is not None:
        correo = datos.correo.lower()
        revisar_correo(sesion, correo, usuario.id)
        usuario.correo = correo
    if datos.usuario is not None:
        nombre_usuario = datos.usuario.lower()
        revisar_usuario(sesion, nombre_usuario, usuario.id)
        usuario.usuario = nombre_usuario
    if datos.nombre is not None:
        usuario.nombre = datos.nombre
    if datos.contrasena is not None:
        usuario.contrasena = cifrar_contrasena(datos.contrasena)
    if datos.rol is not None:
        usuario.rol = datos.rol
    if datos.estado is not None:
        usuario.estado = datos.estado
    sesion.commit()
    sesion.refresh(usuario)
    return usuario


def eliminar(sesion: Session, usuario_id: int):
    usuario = buscar(sesion, usuario_id)
    if usuario.imagenes:
        raise HTTPException(409, "No se puede eliminar: el usuario tiene imágenes registradas")
    sesion.delete(usuario)
    sesion.commit()


def iniciar_sesion(sesion: Session, datos: InicioSesion, request: Request | None = None) -> Usuario:
    identificador = datos.identificador.strip().lower()
    ip = auditoria.ip_de(request)
    espera = segundos_de_bloqueo(identificador, ip)
    if espera:
        auditoria.registrar(sesion, "login_bloqueado", None, request, identificador, resultado="denegado")
        raise HTTPException(429, f"Demasiados intentos fallidos. Intenta de nuevo en {(espera + 59) // 60} minutos",
                            headers={"Retry-After": str(espera)})
    usuario = sesion.scalar(select(Usuario).where(
        or_(Usuario.correo == identificador, Usuario.usuario == identificador)
    ))
    if usuario is None or not verificar_contrasena(datos.contrasena, usuario.contrasena):
        bloqueada = registrar_fallo(identificador, ip)
        auditoria.registrar(sesion, "login_fallido", usuario.id if usuario else None, request,
                            identificador, resultado="fallido")
        if bloqueada:
            auditoria.registrar(sesion, "cuenta_bloqueada", usuario.id if usuario else None, request,
                                f"{identificador}: 5 intentos fallidos, bloqueo de 15 min", resultado="denegado")
        raise HTTPException(401, "Correo, usuario o contraseña incorrectos")
    if usuario.estado != "Activo":
        auditoria.registrar(sesion, "login_cuenta_inactiva", usuario.id, request, usuario.estado,
                            resultado="denegado")
        raise HTTPException(403, f"Tu cuenta está {usuario.estado.lower()[:-1]}a. Habla con un administrador")
    limpiar_fallos(identificador)
    # Migración a Argon2id (H-05): el hash viejo se reemplaza en el primer login correcto
    if necesita_migrar(usuario.contrasena):
        usuario.contrasena = cifrar_contrasena(datos.contrasena)
        sesion.commit()
    auditoria.registrar(sesion, "login_correcto", usuario.id, request)
    return usuario
