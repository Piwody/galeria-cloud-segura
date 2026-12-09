from datetime import datetime
from typing import Annotated, Literal

from pydantic import AfterValidator, BaseModel, ConfigDict, Field

from app.config import LARGO_MAXIMO_DESCRIPCION, LARGO_MINIMO_CONTRASENA

Rol = Literal["Administrador", "Editor", "Usuario"]
Estado = Literal["Activo", "Inactivo", "Suspendido"]
Visibilidad = Literal["Pública", "Privada"]
Correo = str
PATRON_CORREO = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"
# Usuario: de 3 a 40 caracteres, letras, números y símbolos, sin espacios ni @ (la @ es para el correo)
PATRON_USUARIO = r"^[^\s@]{3,40}$"
# Nombre y apellido: una sola palabra, solo letras (incluye tildes y ñ)
PATRON_LETRAS = r"^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{2,50}$"


# Contraseñas filtradas más usadas (lista corta de ejemplo; RS-02 pide rechazar las comunes)
CONTRASENAS_COMUNES = {
    "password123", "password1234", "contrasena123", "contraseña123", "123456789012", "qwerty123456",
    "administrador1", "admin1234567", "muralia2026", "bienvenido123", "ecuador12345", "iloveyou1234",
}


def validar_contrasena(valor: str) -> str:
    if len(valor) < LARGO_MINIMO_CONTRASENA:
        raise ValueError(f"La contraseña debe tener mínimo {LARGO_MINIMO_CONTRASENA} caracteres")
    if valor.lower() in CONTRASENAS_COMUNES:
        raise ValueError("Esa contraseña es muy común. Elige otra")
    if not any(c.isupper() for c in valor):
        raise ValueError("La contraseña debe tener al menos una letra mayúscula")
    if not any(c.isdigit() for c in valor):
        raise ValueError("La contraseña debe tener al menos un número")
    return valor


Contrasena = Annotated[str, AfterValidator(validar_contrasena)]


class CategoriaCrear(BaseModel):
    nombre: str = Field(min_length=2, max_length=60)
    descripcion: str = ""


class CategoriaActualizar(BaseModel):
    nombre: str | None = Field(default=None, min_length=2, max_length=60)
    descripcion: str | None = None


class CategoriaRespuesta(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    descripcion: str
    total_imagenes: int = 0


class UsuarioCrear(BaseModel):
    nombre: str = Field(min_length=2, max_length=100)
    usuario: str = Field(pattern=PATRON_USUARIO)
    correo: Correo = Field(pattern=PATRON_CORREO)
    contrasena: Contrasena
    rol: Rol = "Usuario"
    estado: Estado = "Activo"


class UsuarioActualizar(BaseModel):
    nombre: str | None = Field(default=None, min_length=2, max_length=100)
    usuario: str | None = Field(default=None, pattern=PATRON_USUARIO)
    correo: Correo | None = Field(default=None, pattern=PATRON_CORREO)
    contrasena: Contrasena | None = None
    rol: Rol | None = None
    estado: Estado | None = None


class UsuarioRespuesta(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    usuario: str
    correo: str
    rol: str
    estado: str
    total_imagenes: int = 0


class RegistroUsuario(BaseModel):
    nombre: str = Field(pattern=PATRON_LETRAS)
    apellido: str = Field(pattern=PATRON_LETRAS)
    usuario: str = Field(pattern=PATRON_USUARIO)
    correo: Correo = Field(pattern=PATRON_CORREO)
    contrasena: Contrasena


class SesionIniciada(UsuarioRespuesta):
    token: str
    expira: int


class InicioSesion(BaseModel):
    identificador: str = Field(min_length=3)
    contrasena: str = Field(min_length=1)


class SolicitudSubida(BaseModel):
    tipo: str
    tamano: int = Field(gt=0)
    categoria_id: int


class FirmaSubida(BaseModel):
    url_subida: str
    campos: dict[str, str]
    url_imagen: str


class ImagenCrear(BaseModel):
    titulo: str = Field(min_length=2, max_length=120)
    descripcion: str = Field(default="", max_length=LARGO_MAXIMO_DESCRIPCION)
    visibilidad: Visibilidad = "Pública"
    categoria_id: int
    usuario_id: int | None = None  # se ignora: el autor sale del token de sesión
    url: str = Field(max_length=500)
    nombre_archivo: str = Field(min_length=1, max_length=200)


class ImagenActualizar(BaseModel):
    titulo: str | None = Field(default=None, min_length=2, max_length=120)
    descripcion: str | None = Field(default=None, max_length=LARGO_MAXIMO_DESCRIPCION)
    visibilidad: Visibilidad | None = None
    categoria_id: int | None = None


class ImagenRespuesta(BaseModel):
    id: int
    titulo: str
    archivo: str
    url: str
    descripcion: str
    visibilidad: str
    formato: str
    tamano_kb: int
    fecha_registro: datetime
    categoria: CategoriaRespuesta
    usuario: UsuarioRespuesta
    vistas: int = 0
    me_gusta: int = 0
    le_gusta: bool = False
    guardada: bool = False


class AccionUsuario(BaseModel):
    usuario_id: int | None = None  # se ignora: el usuario sale del token de sesión


class RegistroAuditoriaRespuesta(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    fecha: datetime
    usuario_id: int | None
    accion: str
    detalle: str
    ip: str
    resultado: str
