import { useState } from "react";
import IconoCorazon from "./IconoCorazon.jsx";
import { USUARIO_ACTUAL, formatoNumero, llamarApi } from "../servicios/api.js";

// Botón de corazón. Al tocarlo cambia al instante y luego confirma con la API.
// Si la API falla, vuelve a como estaba.
function BotonMeGusta({ imagen, onCambio, conTexto, soloIcono, clase }) {
    const [latido, setLatido] = useState(false);

    let clases = "boton-me-gusta";
    if (conTexto) clases = clases + " con-texto";
    if (clase) clases = clases + " " + clase;
    if (imagen.le_gusta) clases = clases + " activo";
    if (latido) clases = clases + " latido";

    function cambiar(evento) {
        evento.preventDefault();
        evento.stopPropagation();
        if (USUARIO_ACTUAL === null) {
            return;
        }
        const antes = imagen;
        const leGusta = !imagen.le_gusta;
        onCambio({
            ...imagen,
            le_gusta: leGusta,
            me_gusta: imagen.me_gusta + (leGusta ? 1 : -1),
        });
        setLatido(leGusta);

        llamarApi(
            "POST",
            "/imagenes/" + imagen.id + "/me-gusta",
            null,
            (respuesta) => {
                onCambio({
                    ...antes,
                    le_gusta: respuesta.le_gusta,
                    me_gusta: respuesta.me_gusta,
                });
            },
            () => {
                onCambio(antes);
            },
        );
    }

    return (
        <button
            type="button"
            class={clases}
            aria-pressed={imagen.le_gusta ? "true" : "false"}
            title={imagen.le_gusta ? "Quitar me gusta" : "Me gusta"}
            onClick={cambiar}
            onAnimationEnd={() => setLatido(false)}
        >
            <IconoCorazon />
            {!soloIcono && (
                <span>
                    {formatoNumero(imagen.me_gusta)}
                    {conTexto && " me gusta"}
                </span>
            )}
        </button>
    );
}

export default BotonMeGusta;
