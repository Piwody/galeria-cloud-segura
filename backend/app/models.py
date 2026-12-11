from datetime import datetime
from typing import List, Optional

from pydantic import NaiveDatetime
from sqlmodel import Field, Relationship, SQLModel

class Usuario(SQLModel, table=True):
    __tablename__ = "usuarios"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=100)
    usuario: str = Field(max_length=40, unique=True)
    correo: str = Field(max_length=120, unique=True)
    contrasena: str = Field(max_length=200)
    rol: str = Field(default="Usuario", max_length=20)
    estado: str = Field(default="Activo", max_length=20)

    imagenes: List["Imagen"] = Relationship(back_populates="usuario")

class Categoria(SQLModel, table=True):
    __tablename__ = "categorias"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(max_length=60, unique=True)
    descripcion: str = ""

    imagenes: List["Imagen"] = Relationship(back_populates="categoria")

class Imagen(SQLModel, table=True):
    __tablename__ = "imagenes"

    id: Optional[int] = Field(default=None, primary_key=True)
    titulo: str = Field(max_length=120)
    url: str = Field(max_length=500, unique=True)
    nombre_archivo: str = Field(max_length=200)
    formato: str = Field(max_length=10)
    tamano_kb: int
    descripcion: str = ""
    visibilidad: str = Field(default="Pública", max_length=10)
    fecha_registro: NaiveDatetime = Field(default_factory=datetime.now)
    categoria_id: int = Field(foreign_key="categorias.id")
    usuario_id: int = Field(foreign_key="usuarios.id")
    vistas: int = 0

    categoria: Categoria = Relationship(back_populates="imagenes")
    usuario: Usuario = Relationship(back_populates="imagenes")
    me_gusta: List["MeGusta"] = Relationship(sa_relationship_kwargs={"cascade": "all, delete-orphan"})
    favoritos: List["Favorito"] = Relationship(sa_relationship_kwargs={"cascade": "all, delete-orphan"})

class MeGusta(SQLModel, table=True):
    __tablename__ = "me_gusta"

    usuario_id: int = Field(foreign_key="usuarios.id", ondelete="CASCADE", primary_key=True)
    imagen_id: int = Field(foreign_key="imagenes.id", ondelete="CASCADE", primary_key=True)
    fecha: NaiveDatetime = Field(default_factory=datetime.now)

class Favorito(SQLModel, table=True):
    __tablename__ = "favoritos"

    usuario_id: int = Field(foreign_key="usuarios.id", ondelete="CASCADE", primary_key=True)
    imagen_id: int = Field(foreign_key="imagenes.id", ondelete="CASCADE", primary_key=True)
    fecha: NaiveDatetime = Field(default_factory=datetime.now)

class RegistroAuditoria(SQLModel, table=True):
    __tablename__ = "registro_auditoria"

    id: Optional[int] = Field(default=None, primary_key=True)
    fecha: NaiveDatetime = Field(default_factory=datetime.now)
    usuario_id: Optional[int] = None
    accion: str = Field(max_length=40)
    detalle: str = ""
    ip: str = Field(default="", max_length=45)
    resultado: str = Field(default="ok", max_length=20)
