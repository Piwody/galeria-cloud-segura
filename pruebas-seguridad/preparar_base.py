import sys
from pathlib import Path

sys.path.insert(0, str(Path.cwd()))
from app import s3

s3.subir_desde_disco = lambda *args, **kwargs: None

from sqlmodel import Session

from app.database import crear_tablas, motor
from app.datos_iniciales import cargar_datos_iniciales

crear_tablas()
with Session(motor) as sesion:
    cargar_datos_iniciales(sesion)
print("Base de prueba lista")
