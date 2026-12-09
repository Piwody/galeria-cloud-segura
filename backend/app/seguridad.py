import base64
import hashlib
import hmac
import json
import os
import secrets
import time

from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError

from app.config import CARPETA_BACKEND, HORAS_SESION

# Argon2id con los parámetros recomendados por OWASP (19 MiB de memoria, 2 iteraciones)
_argon2 = PasswordHasher(time_cost=2, memory_cost=19456, parallelism=1)


def cifrar_contrasena(contrasena: str) -> str:
    return _argon2.hash(contrasena)


def _verificar_pbkdf2(contrasena: str, guardada: str) -> bool:
    """Formato anterior (sal$hash PBKDF2-SHA256). Se mantiene solo para migrar cuentas antiguas."""
    sal, clave = guardada.split("$")
    nueva = hashlib.pbkdf2_hmac("sha256", contrasena.encode(), sal.encode(), 200_000)
    return secrets.compare_digest(nueva.hex(), clave)


def verificar_contrasena(contrasena: str, guardada: str) -> bool:
    if guardada.startswith("$argon2"):
        try:
            return _argon2.verify(guardada, contrasena)
        except (VerificationError, InvalidHashError):
            return False
    return _verificar_pbkdf2(contrasena, guardada)


def necesita_migrar(guardada: str) -> bool:
    """True si el hash es PBKDF2 o un Argon2id con parámetros viejos: se recalcula en el siguiente login."""
    return not guardada.startswith("$argon2id$") or _argon2.check_needs_rehash(guardada)


# ---------- Token de sesión ----------
# El servidor firma {id, exp} con HMAC-SHA256. El navegador no puede cambiar el id sin invalidar la firma.
def _cargar_secreto() -> bytes:
    desde_entorno = os.getenv("MURALIA_SECRETO")
    if desde_entorno:
        return desde_entorno.encode()
    archivo = CARPETA_BACKEND / ".secreto_sesion"
    if not archivo.exists():
        archivo.write_text(secrets.token_hex(32))
    return archivo.read_text().strip().encode()


SECRETO = _cargar_secreto()


def _b64(datos: bytes) -> str:
    return base64.urlsafe_b64encode(datos).rstrip(b"=").decode()


def _desde_b64(texto: str) -> bytes:
    return base64.urlsafe_b64decode(texto + "=" * (-len(texto) % 4))


def crear_token(usuario_id: int) -> tuple[str, int]:
    expira = int(time.time()) + HORAS_SESION * 3600
    carga = _b64(json.dumps({"id": usuario_id, "exp": expira}, separators=(",", ":")).encode())
    firma = _b64(hmac.new(SECRETO, carga.encode(), hashlib.sha256).digest())
    return f"{carga}.{firma}", expira


def leer_token(token: str) -> int | None:
    """Devuelve el id del usuario si la firma es válida y el token no venció; si no, None."""
    try:
        carga, firma = token.split(".")
        esperada = _b64(hmac.new(SECRETO, carga.encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(firma, esperada):
            return None
        datos = json.loads(_desde_b64(carga))
        if int(datos["exp"]) < time.time():
            return None
        return int(datos["id"])
    except (ValueError, KeyError, TypeError):
        return None


# ---------- Bloqueo de intentos fallidos ----------
MAX_FALLOS_CUENTA = 5
MAX_FALLOS_IP = 20
VENTANA_SEGUNDOS = 15 * 60
BLOQUEO_SEGUNDOS = 15 * 60

_fallos_cuenta: dict[str, list[float]] = {}
_fallos_ip: dict[str, list[float]] = {}
_bloqueadas: dict[str, float] = {}


def _recientes(lista: list[float], ahora: float) -> list[float]:
    return [t for t in lista if ahora - t < VENTANA_SEGUNDOS]


def segundos_de_bloqueo(identificador: str, ip: str) -> int:
    """Segundos que faltan para poder intentar de nuevo (0 si no hay bloqueo)."""
    ahora = time.time()
    hasta = _bloqueadas.get(identificador, 0)
    if hasta > ahora:
        return int(hasta - ahora) + 1
    if len(_recientes(_fallos_ip.get(ip, []), ahora)) >= MAX_FALLOS_IP:
        return BLOQUEO_SEGUNDOS
    return 0


def registrar_fallo(identificador: str, ip: str) -> bool:
    """Suma un fallo. Devuelve True si con este fallo la cuenta quedó bloqueada."""
    ahora = time.time()
    _fallos_ip[ip] = _recientes(_fallos_ip.get(ip, []), ahora) + [ahora]
    fallos = _recientes(_fallos_cuenta.get(identificador, []), ahora) + [ahora]
    _fallos_cuenta[identificador] = fallos
    if len(fallos) >= MAX_FALLOS_CUENTA:
        _bloqueadas[identificador] = ahora + BLOQUEO_SEGUNDOS
        _fallos_cuenta[identificador] = []
        return True
    return False


def limpiar_fallos(identificador: str):
    _fallos_cuenta.pop(identificador, None)
    _bloqueadas.pop(identificador, None)
