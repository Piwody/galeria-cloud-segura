from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.autenticacion import solo_administrador
from app.database import obtener_sesion
from app.models import Usuario
from app.schemas import RegistroAuditoriaRespuesta
from app.services import auditoria as servicio

# Solo lectura: no hay rutas para editar ni borrar entradas del registro
router = APIRouter(prefix="/auditoria", tags=["Auditoría"])


@router.get("", response_model=list[RegistroAuditoriaRespuesta])
def consultar_registro(limite: int = 200, sesion: Session = Depends(obtener_sesion),
                       _: Usuario = Depends(solo_administrador)):
    return servicio.listar(sesion, min(max(limite, 1), 500))
