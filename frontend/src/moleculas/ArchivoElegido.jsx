import { LuX } from "react-icons/lu";

// Miniatura del archivo elegido, su tamaño y la barra de avance de la subida
function ArchivoElegido({ vista, estado, editando, enviando, alQuitar }) {
    return (
        <div className="flex items-center gap-3.5 rounded-2xl border border-linea bg-white p-3">
            <img src={vista.url} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-papel object-cover" />
            <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-2 text-[13px]">
                    <strong className="truncate">{vista.nombre}</strong>
                    <span className="text-gris">{vista.tamano}</span>
                </p>
                <div className="my-1.5 h-1.5 overflow-hidden rounded-full bg-linea">
                    <div className="h-full rounded-full bg-vino transition-all" style={{ width: estado.avance }}></div>
                </div>
                <p className="text-xs text-gris">{estado.texto}</p>
            </div>
            {!editando && (
                <button
                    type="button"
                    title="Quitar archivo"
                    disabled={enviando}
                    onClick={alQuitar}
                    className="cursor-pointer text-gris"
                >
                    <LuX size={18} />
                </button>
            )}
        </div>
    );
}

export default ArchivoElegido;
