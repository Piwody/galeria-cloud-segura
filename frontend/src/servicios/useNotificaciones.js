import { useEffect, useState } from "react";
import { USUARIO_ACTUAL, llamarApi } from "./api.js";

// Las notificaciones son las imágenes que subieron otros usuarios.
// "Limpiar" guarda la fecha de la última imagen vista.
function claveNotificaciones() {
    return "muralia_notificaciones_" + USUARIO_ACTUAL;
}

function leerMarca() {
    try {
        return localStorage.getItem(claveNotificaciones()) || "";
    } catch (error) {
        return "";
    }
}

function useNotificaciones() {
    const [nuevas, setNuevas] = useState([]);

    useEffect(() => {
        if (USUARIO_ACTUAL === null) {
            return;
        }
        llamarApi(
            "GET",
            "/imagenes",
            null,
            (imagenes) => {
                const marca = leerMarca();
                const lista = imagenes
                    .filter((imagen) => imagen.usuario.id !== USUARIO_ACTUAL && imagen.fecha_registro > marca)
                    .sort((a, b) => b.fecha_registro.localeCompare(a.fecha_registro));
                setNuevas(lista);
            },
            () => {},
        );
    }, []);

    function limpiar() {
        if (nuevas.length === 0) {
            return;
        }
        try {
            localStorage.setItem(claveNotificaciones(), nuevas[0].fecha_registro);
        } catch (error) {}
        setNuevas([]);
    }

    return { nuevas, limpiar };
}

export default useNotificaciones;
