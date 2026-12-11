import sys
from pathlib import Path

sys.path.insert(0, str(Path.cwd()))
from app import s3

s3.subir_desde_disco = lambda *args, **kwargs: None

from app.database import Base, SesionLocal, actualizar_esquema, motor
from app.datos_iniciales import cargar_datos_iniciales

Base.metadata.create_all(motor)
actualizar_esquema()
with SesionLocal() as sesion:
    cargar_datos_iniciales(sesion)
print("Base de prueba lista")
