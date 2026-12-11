import { LuBookmark } from "react-icons/lu";

function BotonGuardar({ guardada, alGuardar, conTexto }) {
    let clases = "flex cursor-pointer items-center justify-center gap-2 border font-bold hover:opacity-85 ";
    clases = clases + (conTexto ? "rounded-[10px] px-5 py-3 " : "h-11 w-11 rounded-xl ");
    clases = clases + (guardada ? "border-vino bg-vino text-white" : "border-linea bg-white text-vino-oscuro");

    return (
        <button
            type="button"
            className={clases}
            title={guardada ? "Quitar de guardadas" : "Guardar"}
            onClick={alGuardar}
        >
            <LuBookmark size={18} className={guardada ? "fill-current" : ""} />
            {conTexto && (guardada ? "Guardada" : "Guardar")}
        </button>
    );
}

export default BotonGuardar;
