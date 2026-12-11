from sqlalchemy import event
from sqlmodel import Session, SQLModel, create_engine

from app.config import URL_BASE_DATOS

motor = create_engine(URL_BASE_DATOS, connect_args={"check_same_thread": False})

@event.listens_for(motor, "connect")
def activar_claves_foraneas(conexion, _):
    conexion.execute("PRAGMA foreign_keys=ON")

def crear_tablas():
    SQLModel.metadata.create_all(motor)
    with motor.begin() as conexion:
        columnas = [fila[1] for fila in conexion.exec_driver_sql("PRAGMA table_info(imagenes)")]
        if "vistas" not in columnas:
            conexion.exec_driver_sql("ALTER TABLE imagenes ADD COLUMN vistas INTEGER NOT NULL DEFAULT 0")

def obtener_sesion():
    with Session(motor) as sesion:
        yield sesion
