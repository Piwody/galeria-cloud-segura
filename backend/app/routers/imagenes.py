from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

from app.autenticacion import editor_o_administrador, usuario_actual, usuario_opcional
from app.database import obtener_sesion
from app.models import Usuario
from app.schemas import (AccionUsuario, FirmaSubida, ImagenActualizar, ImagenCrear,
                         ImagenRespuesta, SolicitudSubida)
from app.services import auditoria
from app.services import imagenes as servicio

# El usuario de cada acción sale del token de sesión. Los parámetros usuario_id y visitante_id
# que todavía envía el frontend anterior se ignoran (H-01).
router = APIRouter(prefix="/imagenes", tags=["Imágenes"])


@router.post("/subida", response_model=FirmaSubida)
def pedir_permiso_de_subida(datos: SolicitudSubida, sesion: Session = Depends(obtener_sesion),
                            _: Usuario = Depends(editor_o_administrador)):
    return servicio.firmar_subida(sesion, datos)


@router.post("", response_model=ImagenRespuesta, status_code=201)
def registrar_imagen(datos: ImagenCrear, request: Request, sesion: Session = Depends(obtener_sesion),
                     autor: Usuario = Depends(editor_o_administrador)):
    imagen = servicio.crear(sesion, datos, autor)
    auditoria.registrar(sesion, "imagen_creada", autor.id, request, f"imagen {imagen.id}: {imagen.titulo}")
    return servicio.a_respuesta(imagen, autor.id)


@router.get("", response_model=list[ImagenRespuesta])
def consultar_imagenes(categoria_id: int | None = None, usuario_id: int | None = None,
                       sesion: Session = Depends(obtener_sesion),
                       visitante: Usuario | None = Depends(usuario_opcional)):
    imagenes = servicio.listar(sesion, categoria_id, usuario_id, visitante)
    visitante_id = visitante.id if visitante else None
    return [servicio.a_respuesta(i, visitante_id) for i in imagenes]


@router.get("/guardadas", response_model=list[ImagenRespuesta])
def consultar_guardadas(sesion: Session = Depends(obtener_sesion), usuario: Usuario = Depends(usuario_actual)):
    return [servicio.a_respuesta(i, usuario.id) for i in servicio.listar_guardadas(sesion, usuario)]


@router.get("/me-gusta", response_model=list[ImagenRespuesta])
def consultar_me_gusta(sesion: Session = Depends(obtener_sesion), usuario: Usuario = Depends(usuario_actual)):
    return [servicio.a_respuesta(i, usuario.id) for i in servicio.listar_con_me_gusta(sesion, usuario)]


@router.get("/{imagen_id}", response_model=ImagenRespuesta)
def consultar_imagen(imagen_id: int, contar_vista: bool = False, sesion: Session = Depends(obtener_sesion),
                     visitante: Usuario | None = Depends(usuario_opcional)):
    imagen = servicio.buscar_visible(sesion, imagen_id, visitante)
    if contar_vista:
        servicio.sumar_vista(sesion, imagen)
    return servicio.a_respuesta(imagen, visitante.id if visitante else None)


@router.post("/{imagen_id}/me-gusta", response_model=ImagenRespuesta)
def dar_o_quitar_me_gusta(imagen_id: int, _: AccionUsuario | None = None,
                          sesion: Session = Depends(obtener_sesion), usuario: Usuario = Depends(usuario_actual)):
    return servicio.a_respuesta(servicio.alternar_me_gusta(sesion, imagen_id, usuario), usuario.id)


@router.post("/{imagen_id}/guardar", response_model=ImagenRespuesta)
def guardar_o_quitar(imagen_id: int, _: AccionUsuario | None = None,
                     sesion: Session = Depends(obtener_sesion), usuario: Usuario = Depends(usuario_actual)):
    return servicio.a_respuesta(servicio.alternar_guardada(sesion, imagen_id, usuario), usuario.id)


@router.put("/{imagen_id}", response_model=ImagenRespuesta)
def actualizar_imagen(imagen_id: int, datos: ImagenActualizar, sesion: Session = Depends(obtener_sesion),
                      usuario: Usuario = Depends(usuario_actual)):
    return servicio.a_respuesta(servicio.actualizar(sesion, imagen_id, datos, usuario), usuario.id)


@router.delete("/{imagen_id}", status_code=204)
def eliminar_imagen(imagen_id: int, request: Request, sesion: Session = Depends(obtener_sesion),
                    usuario: Usuario = Depends(usuario_actual)):
    titulo = servicio.buscar_visible(sesion, imagen_id, usuario).titulo
    servicio.eliminar(sesion, imagen_id, usuario)
    auditoria.registrar(sesion, "imagen_eliminada", usuario.id, request, f"imagen {imagen_id}: {titulo}")
