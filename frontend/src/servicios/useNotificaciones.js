import { useEffect, useState } from "react";
import { API_URL, USUARIO_ACTUAL, revisarRespuesta, token } from "./api";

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
        fetch(API_URL + "/imagenes", { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) return;
                const marca = leerMarca();
                const lista = data
                    .filter((imagen) => imagen.usuario.id !== USUARIO_ACTUAL && imagen.fecha_registro > marca)
                    .sort((a, b) => b.fecha_registro.localeCompare(a.fecha_registro));
                setNuevas(lista);
            })
            .catch(() => {});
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
