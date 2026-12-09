from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.autenticacion import solo_administrador
from app.database import obtener_sesion
from app.models import Usuario
from app.schemas import UsuarioActualizar, UsuarioCrear, UsuarioRespuesta
from app.services import auditoria
from app.services import usuarios as servicio

# Toda la gestión de usuarios es solo para Administradores (H-02, RS-06)
router = APIRouter(prefix="/usuarios", tags=["Usuarios"])


@router.post("", response_model=UsuarioRespuesta, status_code=201)
def registrar_usuario(datos: UsuarioCrear, request: Request, sesion: Session = Depends(obtener_sesion),
                      admin: Usuario = Depends(solo_administrador)):
    nuevo = servicio.crear(sesion, datos)
    auditoria.registrar(sesion, "usuario_creado", admin.id, request, f"{nuevo.usuario} con rol {nuevo.rol}")
    return servicio.a_respuesta(nuevo)


@router.get("", response_model=list[UsuarioRespuesta])
def consultar_usuarios(sesion: Session = Depends(obtener_sesion), _: Usuario = Depends(solo_administrador)):
    return [servicio.a_respuesta(u) for u in servicio.listar(sesion)]


@router.get("/{usuario_id}", response_model=UsuarioRespuesta)
def consultar_usuario(usuario_id: int, sesion: Session = Depends(obtener_sesion),
                      _: Usuario = Depends(solo_administrador)):
    return servicio.a_respuesta(servicio.buscar(sesion, usuario_id))


@router.put("/{usuario_id}", response_model=UsuarioRespuesta)
def actualizar_usuario(usuario_id: int, datos: UsuarioActualizar, request: Request,
                       sesion: Session = Depends(obtener_sesion),
                       admin: Usuario = Depends(solo_administrador)):
    antes = servicio.buscar(sesion, usuario_id)
    rol_antes, estado_antes = antes.rol, antes.estado
    if usuario_id == admin.id and (datos.rol not in (None, "Administrador") or datos.estado not in (None, "Activo")):
        raise HTTPException(409, "No puedes quitarte el rol de Administrador ni suspender tu propia cuenta")
    usuario = servicio.actualizar(sesion, usuario_id, datos)
    if usuario.rol != rol_antes:
        auditoria.registrar(sesion, "cambio_rol", admin.id, request,
                            f"{usuario.usuario}: {rol_antes} -> {usuario.rol}")
    if usuario.estado != estado_antes:
        auditoria.registrar(sesion, "cambio_estado", admin.id, request,
                            f"{usuario.usuario}: {estado_antes} -> {usuario.estado}")
    return servicio.a_respuesta(usuario)


@router.delete("/{usuario_id}", status_code=204)
def eliminar_usuario(usuario_id: int, request: Request, sesion: Session = Depends(obtener_sesion),
                     admin: Usuario = Depends(solo_administrador)):
    if usuario_id == admin.id:
        raise HTTPException(409, "No puedes eliminar tu propia cuenta")
    nombre = servicio.buscar(sesion, usuario_id).usuario
    servicio.eliminar(sesion, usuario_id)
    auditoria.registrar(sesion, "usuario_eliminado", admin.id, request, nombre)
