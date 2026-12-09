import logging

from fastapi import Request
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import RegistroAuditoria

registro = logging.getLogger("muralia.auditoria")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")

# Acciones que además generan una alerta en el registro del servidor
ACCIONES_CON_ALERTA = {"cuenta_bloqueada", "cambio_rol", "usuario_eliminado"}


def ip_de(request: Request | None) -> str:
    if request is None or request.client is None:
        return ""
    return request.client.host


def registrar(sesion: Session, accion: str, usuario_id: int | None, request: Request | None = None,
              detalle: str = "", resultado: str = "ok"):
    entrada = RegistroAuditoria(accion=accion, usuario_id=usuario_id, detalle=detalle,
                                ip=ip_de(request), resultado=resultado)
    sesion.add(entrada)
    sesion.commit()
    if accion in ACCIONES_CON_ALERTA:
        registro.warning("ALERTA %s · usuario=%s · %s · ip=%s", accion, usuario_id, detalle, entrada.ip)


def listar(sesion: Session, limite: int = 200) -> list[RegistroAuditoria]:
    return list(sesion.scalars(select(RegistroAuditoria).order_by(RegistroAuditoria.id.desc()).limit(limite)))
