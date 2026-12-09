"""Crea una base de prueba (backend/galeria.db) con las 6 cuentas y 12 imágenes de ejemplo,
sin subir nada a S3. Uso: cd backend && python ../pruebas-seguridad/preparar_base.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path.cwd()))
from app import s3  # noqa: E402

s3.subir_desde_disco = lambda *args, **kwargs: None  # sin conexión con AWS en el entorno de pruebas

from app.database import Base, SesionLocal, actualizar_esquema, motor  # noqa: E402
from app.datos_iniciales import cargar_datos_iniciales  # noqa: E402

Base.metadata.create_all(motor)
actualizar_esquema()
with SesionLocal() as sesion:
    cargar_datos_iniciales(sesion)
print("Base de prueba lista")
