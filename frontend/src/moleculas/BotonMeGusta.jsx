import { LuHeart } from "react-icons/lu";
import { pedir } from "../api";

// Corazón de me gusta: cambia al instante y luego confirma con la API
function BotonMeGusta({ imagen, alCambiar, conTexto, soloIcono }) {
    function cambiar(evento) {
        evento.stopPropagation(); // para que no se abra la tarjeta
        const antes = imagen;
        const leGusta = !imagen.le_gusta;
        alCambiar({ ...imagen, le_gusta: leGusta, me_gusta: imagen.me_gusta + (leGusta ? 1 : -1) });

        pedir("/imagenes/" + imagen.id + "/me-gusta", { method: "POST" })
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    alCambiar(antes);
                    return;
                }
                alCambiar({ ...antes, le_gusta: data.le_gusta, me_gusta: data.me_gusta });
            })
            .catch(() => alCambiar(antes));
    }

    let clases =
        "inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-xs font-bold hover:bg-rojo/10 active:scale-110 ";
    clases = clases + (imagen.le_gusta ? "text-rojo" : "text-gris hover:text-rojo");
    if (soloIcono) {
        clases = clases + " h-11 w-11 justify-center rounded-xl border border-linea bg-white";
    }

    return (
        <button
            type="button"
            className={clases}
            title={imagen.le_gusta ? "Quitar me gusta" : "Me gusta"}
            onClick={cambiar}
        >
            <LuHeart size={16} className={imagen.le_gusta ? "fill-current" : ""} />
            {!soloIcono && <span>{imagen.me_gusta + (conTexto ? " me gusta" : "")}</span>}
        </button>
    );
}

export default BotonMeGusta;
