"""Quién hace cada petición. El usuario se obtiene SIEMPRE del token firmado, nunca de un usuario_id
enviado por el navegador (hallazgo H-01 de la Fase 3)."""
from fastapi import Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.database import obtener_sesion
from app.models import Usuario
from app.seguridad import leer_token
from app.services import auditoria

_bearer = HTTPBearer(auto_error=False)


def usuario_opcional(credenciales: HTTPAuthorizationCredentials | None = Depends(_bearer),
                     sesion: Session = Depends(obtener_sesion)) -> Usuario | None:
    if credenciales is None:
        return None
    usuario_id = leer_token(credenciales.credentials)
    if usuario_id is None:
        raise HTTPException(401, "La sesión no es válida o ya venció. Inicia sesión de nuevo",
                            headers={"WWW-Authenticate": "Bearer"})
    usuario = sesion.get(Usuario, usuario_id)
    # El estado se revisa en cada petición: una cuenta suspendida pierde el acceso al instante (RS-07)
    if usuario is None or usuario.estado != "Activo":
        raise HTTPException(401, "Tu cuenta ya no tiene acceso. Inicia sesión de nuevo",
                            headers={"WWW-Authenticate": "Bearer"})
    return usuario


def usuario_actual(usuario: Usuario | None = Depends(usuario_opcional)) -> Usuario:
    if usuario is None:
        raise HTTPException(401, "Debes iniciar sesión", headers={"WWW-Authenticate": "Bearer"})
    return usuario


def exigir_rol(*roles: str):
    def verificar(request: Request, usuario: Usuario = Depends(usuario_actual),
                  sesion: Session = Depends(obtener_sesion)) -> Usuario:
        if usuario.rol not in roles:
            auditoria.registrar(sesion, "acceso_denegado", usuario.id, request,
                                f"{request.method} {request.url.path} requiere {' o '.join(roles)}",
                                resultado="denegado")
            raise HTTPException(403, "No tienes permisos para esta acción")
        return usuario
    return verificar


solo_administrador = exigir_rol("Administrador")
editor_o_administrador = exigir_rol("Editor", "Administrador")
