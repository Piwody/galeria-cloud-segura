export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const CLAVE_SESION = "muralia_usuario";

export function usuarioActual() {
    try {
        const guardado = localStorage.getItem(CLAVE_SESION) || sessionStorage.getItem(CLAVE_SESION);
        return guardado ? JSON.parse(guardado) : null;
    } catch (error) {
        return null;
    }
}

export function guardarSesion(usuario, recordar) {
    try {
        localStorage.removeItem(CLAVE_SESION);
        sessionStorage.removeItem(CLAVE_SESION);
        const almacen = recordar ? localStorage : sessionStorage;
        almacen.setItem(CLAVE_SESION, JSON.stringify(usuario));
    } catch (error) {}
}

export function cerrarSesion() {
    try {
        localStorage.removeItem(CLAVE_SESION);
        sessionStorage.removeItem(CLAVE_SESION);
    } catch (error) {}
}

export const USUARIO_ACTUAL = usuarioActual() ? usuarioActual().id : null;

export function esAdministrador() {
    const usuario = usuarioActual();
    return usuario !== null && usuario.rol === "Administrador";
}

export function protegerPagina(soloAdmin) {
    if (usuarioActual() === null || !usuarioActual().token) {
        location.replace("../01-inicio-sesion/index.html");
        return false;
    }
    if (soloAdmin && !esAdministrador()) {
        location.replace("../02-galeria-principal/index.html");
        return false;
    }
    return true;
}

function tokenActual() {
    const usuario = usuarioActual();
    return usuario && usuario.token ? usuario.token : null;
}

export function llamarApi(metodo, ruta, datos, siTodoBien, siHayError) {
    const opciones = { method: metodo, headers: {} };
    const token = tokenActual();
    if (token) {
        opciones.headers["Authorization"] = "Bearer " + token;
    }

    if (datos) {
        opciones.headers["Content-Type"] = "application/json";
        opciones.body = JSON.stringify(datos);
    }

    fetch(API_URL + ruta, opciones)
        .then((respuesta) => {
            if (respuesta.status === 401 && token && !ruta.startsWith("/auth/")) {
                cerrarSesion();
                location.replace("../01-inicio-sesion/index.html");
                return;
            }
            if (respuesta.status === 204) {
                siTodoBien(null);
                return;
            }
            respuesta
                .json()
                .then((resultado) => {
                    if (respuesta.ok) {
                        siTodoBien(resultado);
                    } else {
                        siHayError(textoDelError(resultado));
                    }
                })
                .catch(() => {
                    siHayError("La API respondió con un error (código " + respuesta.status + ").");
                });
        })
        .catch(() => {
            siHayError("No se pudo conectar con la API (" + API_URL + "). Revisa que el backend esté encendido.");
        });
}

function textoDelError(resultado) {
    if (typeof resultado.detail === "string") {
        return resultado.detail;
    }
    if (Array.isArray(resultado.detail) && resultado.detail.length > 0) {
        const texto = String(resultado.detail[0].msg);
        if (texto.startsWith("Value error, ")) {
            return texto.replace("Value error, ", "");
        }
    }
    return "Revisa los datos del formulario.";
}

export function iniciales(nombre) {
    const partes = nombre.split(" ");
    let resultado = partes[0].charAt(0);
    if (partes.length > 1) {
        resultado = resultado + partes[1].charAt(0);
    }
    return resultado.toUpperCase();
}

export function colorAvatar(id) {
    const colores = ["avatar-verde", "avatar-verde-oscuro", "avatar-vino"];
    return colores[id % 3];
}

export function fechaCorta(texto) {
    return texto.substring(8, 10) + "/" + texto.substring(5, 7) + "/" + texto.substring(0, 4);
}

export function hora(texto) {
    return texto.substring(11, 16);
}

export function formatoNumero(numero) {
    return Number(numero || 0).toLocaleString("es-EC");
}

export function idDeLaDireccion() {
    return new URLSearchParams(location.search).get("id");
}

export function cerrarVentana() {
    const posicion = window.scrollY;
    location.hash = "";
    window.scrollTo(0, posicion);
}
