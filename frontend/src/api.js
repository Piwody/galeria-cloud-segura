export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const SIN_CONEXION = "No se pudo conectar con la API. Revisa que el backend esté encendido.";

// La sesión se guarda en localStorage ("Recordarme") o en sessionStorage
export function usuarioGuardado() {
    const guardado = localStorage.getItem("muralia_usuario") || sessionStorage.getItem("muralia_usuario");
    return guardado ? JSON.parse(guardado) : null;
}

export function borrarSesion() {
    localStorage.removeItem("muralia_usuario");
    sessionStorage.removeItem("muralia_usuario");
}

// fetch a la API con el token; si la sesión venció (401) vuelve al inicio de sesión
export function pedir(ruta, opciones = {}) {
    const usuario = usuarioGuardado();
    if (usuario) {
        opciones.headers = { ...opciones.headers, Authorization: "Bearer " + usuario.token };
    }
    return fetch(API_URL + ruta, opciones).then((res) => {
        if (res.status === 401 && usuario) {
            borrarSesion();
            window.location.reload();
        }
        return res;
    });
}

// Para POST y PUT con datos en JSON
export function enviar(metodo, ruta, datos) {
    return pedir(ruta, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });
}

// Sube el archivo directo a S3 con el permiso firmado que dio la API (paso 2 del registro)
export function subirAS3(firma, archivo) {
    const formulario = new FormData();
    for (const campo in firma.campos) {
        formulario.append(campo, firma.campos[campo]);
    }
    formulario.append("file", archivo);
    return fetch(firma.url_subida, { method: "POST", body: formulario });
}

// La API manda los errores en "detail": un texto, o una lista cuando un dato no es válido
export function textoDelError(data) {
    if (typeof data.detail === "string") {
        return data.detail;
    }
    return data.detail[0].msg.replace("Value error, ", "");
}

export function iniciales(nombre) {
    const partes = nombre.split(" ");
    let letras = partes[0].charAt(0);
    if (partes.length > 1) {
        letras = letras + partes[1].charAt(0);
    }
    return letras.toUpperCase();
}

export function fechaCorta(texto) {
    return texto.substring(8, 10) + "/" + texto.substring(5, 7) + "/" + texto.substring(0, 4);
}

export function hora(texto) {
    return texto.substring(11, 16);
}
