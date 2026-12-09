from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.config import ORIGENES_PERMITIDOS
from app.database import Base, SesionLocal, actualizar_esquema, motor
from app.datos_iniciales import cargar_datos_iniciales
from app.routers import auditoria, auth, categorias, imagenes, usuarios


@asynccontextmanager
async def inicio(_: FastAPI):
    Base.metadata.create_all(motor)
    actualizar_esquema()
    with SesionLocal() as sesion:
        cargar_datos_iniciales(sesion)
    yield


app = FastAPI(title="Galería Cloud Segura · API", lifespan=inicio)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=ORIGENES_PERMITIDOS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(imagenes.router)
app.include_router(usuarios.router)
app.include_router(categorias.router)
app.include_router(auditoria.router)

# Cabeceras de seguridad en todas las respuestas de la API (H-06). La documentación /docs carga
# Swagger desde un CDN, por eso ahí no se aplica la CSP estricta.
CABECERAS_SEGURIDAD = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Cross-Origin-Resource-Policy": "same-site",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}
CSP_API = "default-src 'none'; frame-ancestors 'none'"


@app.middleware("http")
async def agregar_cabeceras_seguridad(request: Request, siguiente):
    respuesta = await siguiente(request)
    for nombre, valor in CABECERAS_SEGURIDAD.items():
        respuesta.headers.setdefault(nombre, valor)
    if not request.url.path.startswith(("/docs", "/redoc", "/openapi.json")):
        respuesta.headers.setdefault("Content-Security-Policy", CSP_API)
    if request.url.path.startswith("/auth"):
        respuesta.headers["Cache-Control"] = "no-store"
    if request.url.scheme == "https":
        respuesta.headers.setdefault("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
    return respuesta


@app.get("/")
def estado():
    return {"mensaje": "API de Galería Cloud Segura funcionando", "documentacion": "/docs"}
