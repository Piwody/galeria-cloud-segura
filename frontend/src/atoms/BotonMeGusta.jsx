import { useState } from "react";
import IconoCorazon from "./IconoCorazon";
import { API_URL, USUARIO_ACTUAL, formatoNumero, revisarRespuesta, token } from "../servicios/api";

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

        fetch(API_URL + "/imagenes/" + imagen.id + "/me-gusta", {
            method: "POST",
            headers: { Authorization: "Bearer " + token() },
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    onCambio(antes);
                    return;
                }
                onCambio({ ...antes, le_gusta: data.le_gusta, me_gusta: data.me_gusta });
            })
            .catch(() => onCambio(antes));
    }

    return (
        <button
            type="button"
            className={clases}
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
