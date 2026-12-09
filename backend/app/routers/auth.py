from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

from app.autenticacion import usuario_actual
from app.database import obtener_sesion
from app.models import Usuario
from app.schemas import InicioSesion, RegistroUsuario, SesionIniciada, UsuarioCrear, UsuarioRespuesta
from app.seguridad import crear_token
from app.services import auditoria
from app.services import usuarios as servicio

router = APIRouter(prefix="/auth", tags=["Inicio de sesión"])


@router.post("/registro", response_model=UsuarioRespuesta, status_code=201)
def registrar_cuenta(datos: RegistroUsuario, request: Request, sesion: Session = Depends(obtener_sesion)):
    # Se guarda "Nombre Apellido" para que las iniciales salgan de cada uno (ej. Gabriel Terán -> GT)
    nombre = f"{datos.nombre.capitalize()} {datos.apellido.capitalize()}"
    cuenta = datos.model_dump(exclude={"nombre", "apellido"})
    nuevo = UsuarioCrear(**cuenta, nombre=nombre, rol="Usuario", estado="Activo")
    creado = servicio.crear(sesion, nuevo)
    auditoria.registrar(sesion, "registro_cuenta", creado.id, request, creado.usuario)
    return servicio.a_respuesta(creado)


@router.post("/login", response_model=SesionIniciada)
def iniciar_sesion(datos: InicioSesion, request: Request, sesion: Session = Depends(obtener_sesion)):
    usuario = servicio.iniciar_sesion(sesion, datos, request)
    token, expira = crear_token(usuario.id)
    return SesionIniciada(**servicio.a_respuesta(usuario).model_dump(), token=token, expira=expira)


@router.get("/yo", response_model=UsuarioRespuesta)
def quien_soy(usuario: Usuario = Depends(usuario_actual)):
    return servicio.a_respuesta(usuario)
