export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export function usuarioActual() {
    const guardado = localStorage.getItem("muralia_usuario") || sessionStorage.getItem("muralia_usuario");
    if (!guardado) return null;
    return JSON.parse(guardado);
}

// "Recordarme" guarda la sesión en localStorage (queda al cerrar el navegador); si no, en sessionStorage
export function guardarSesion(usuario, recordar) {
    cerrarSesion();
    if (recordar) {
        localStorage.setItem("muralia_usuario", JSON.stringify(usuario));
    } else {
        sessionStorage.setItem("muralia_usuario", JSON.stringify(usuario));
    }
}

export function cerrarSesion() {
    localStorage.removeItem("muralia_usuario");
    sessionStorage.removeItem("muralia_usuario");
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

export function token() {
    const usuario = usuarioActual();
    return usuario ? usuario.token : "";
}

// Si la sesión venció (401) vuelve al inicio de sesión; si no, devuelve la respuesta en JSON
export function revisarRespuesta(res) {
    if (res.status === 401) {
        cerrarSesion();
        location.replace("../01-inicio-sesion/index.html");
    }
    if (res.status === 204) {
        return {};
    }
    return res.json();
}

// La API manda los errores en "detail": un texto, o una lista cuando un dato no es válido
export function textoDelError(data) {
    if (typeof data.detail === "string") {
        return data.detail;
    }
    return data.detail[0].msg.replace("Value error, ", "");
}

export const SIN_CONEXION = "No se pudo conectar con la API. Revisa que el backend esté encendido.";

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

// Lee el ?id= de la dirección, por ejemplo index.html?id=5 devuelve "5"
export function idDeLaDireccion() {
    return new URLSearchParams(location.search).get("id");
}

export function cerrarVentana() {
    const posicion = window.scrollY;
    location.hash = "";
    window.scrollTo(0, posicion);
}

// Imágenes de otros usuarios subidas después de la última vez que se limpiaron las notificaciones
export function imagenesNuevas(lista) {
    const marca = localStorage.getItem("muralia_notificaciones_" + USUARIO_ACTUAL) || "";
    return lista
        .filter((imagen) => imagen.usuario.id !== USUARIO_ACTUAL && imagen.fecha_registro > marca)
        .sort((a, b) => b.fecha_registro.localeCompare(a.fecha_registro));
}
