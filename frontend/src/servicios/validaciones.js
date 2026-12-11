// Reglas de los formularios (registro de usuarios y registro de imágenes)

export const PATRON_CONTRASENA = "(?=.*[A-ZÁÉÍÓÚÜÑ])(?=.*[0-9]).{12,}";

export const REGLAS_CONTRASENA = [
    {
        clave: "largo",
        texto: "Mínimo 12 caracteres",
        cumple: (valor) => valor.length >= 12,
    },
    {
        clave: "mayuscula",
        texto: "Al menos una letra mayúscula",
        cumple: (valor) => /[A-ZÁÉÍÓÚÜÑ]/.test(valor),
    },
    {
        clave: "numero",
        texto: "Al menos un número",
        cumple: (valor) => /[0-9]/.test(valor),
    },
];

const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarRegistro(datos) {
    if (datos.nombre.length < 2) return "El nombre debe tener al menos 2 letras.";
    if (datos.apellido.length < 2) return "El apellido debe tener al menos 2 letras.";
    if (datos.usuario.length < 3) return "El usuario debe tener entre 3 y 40 caracteres.";
    if (!PATRON_CORREO.test(datos.correo.trim())) return "Escribe un correo válido.";
    if (!REGLAS_CONTRASENA.every((regla) => regla.cumple(datos.contrasena))) {
        return "La contraseña debe tener mínimo 12 caracteres, una mayúscula y un número.";
    }
    return "";
}

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANO_MAXIMO = 10 * 1024 * 1024;

export function tamanoLegible(bytes) {
    if (bytes > 1024 * 1024) {
        return (bytes / 1024 / 1024).toFixed(1) + " MB";
    }
    return Math.round(bytes / 1024) + " KB";
}

export function validarImagen(datos, archivo, editando) {
    if (!editando) {
        if (!archivo) return "Elige una imagen antes de registrar.";
        if (!TIPOS_PERMITIDOS.includes(archivo.type)) return "Formato no permitido. Usa JPG, PNG o WEBP.";
        if (archivo.size > TAMANO_MAXIMO) return "La imagen pesa más de 10 MB.";
    }
    const titulo = datos.titulo.trim();
    if (titulo === "") return "Escribe el título de la imagen.";
    if (titulo.length < 2) return "El título debe tener al menos 2 caracteres.";
    if (titulo.length > 120) return "El título puede tener máximo 120 caracteres.";
    if (datos.categoria_id === "") return "Elige una categoría.";
    if (datos.descripcion.length > 500) return "La descripción puede tener máximo 500 caracteres.";
    return "";
}
