import { LuBookmark } from "react-icons/lu";

function BotonGuardar({ guardada, alGuardar, conTexto }) {
    let clases = conTexto ? "boton boton-blanco guardar" : "boton-icono guardar";
    if (guardada) clases = clases + " boton-guardada";

    return (
        <button
            type="button"
            className={clases}
            title={guardada ? "Quitar de guardadas" : "Guardar"}
            aria-pressed={guardada ? "true" : "false"}
            onClick={alGuardar}
        >
            {conTexto ? <LuBookmark size={18} /> : <LuBookmark size={18} title="Guardar" />}
            {conTexto && <span className="guardar-texto">{guardada ? "Guardada" : "Guardar"}</span>}
        </button>
    );
}

export default BotonGuardar;
