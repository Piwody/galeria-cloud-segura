import { LuUpload, LuX } from "react-icons/lu";

function ZonaSubida({ editando, vista, estado, enviando, alElegir, alQuitar }) {
    return (
        <section className="flex flex-col gap-4 md:rounded-[20px] md:border md:border-linea md:bg-white md:p-7">
            <h2 className="hidden font-titulo text-xl font-medium md:block">1. Selecciona tu imagen</h2>
            {!editando && (
                <div className="relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-vino/50 bg-dorado-claro/35 p-5 text-center md:min-h-[420px] md:flex-1">
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={alElegir}
                        title="Elegir imagen"
                        className="absolute inset-0 cursor-pointer opacity-0"
                    />
                    <span className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-vino text-dorado-claro">
                        <LuUpload size={24} />
                    </span>
                    <p className="font-bold md:font-titulo md:text-lg">Haz clic o arrastra tu imagen aquí</p>
                    <p className="text-xs text-gris">Formatos permitidos: JPG, PNG, WEBP · Tamaño máximo 10 MB</p>
                </div>
            )}
            {vista.url && (
                <div className="flex items-center gap-3.5 rounded-2xl border border-linea bg-white p-3">
                    <img src={vista.url} alt="" className="h-14 w-14 shrink-0 rounded-xl bg-papel object-cover" />
                    <div className="min-w-0 flex-1">
                        <p className="flex justify-between gap-2 text-[13px]">
                            <strong className="truncate">{vista.nombre}</strong>
                            <span className="text-gris">{vista.tamano}</span>
                        </p>
                        <div className="my-1.5 h-1.5 overflow-hidden rounded-full bg-linea">
                            <div className="h-full rounded-full bg-vino" style={{ width: estado.avance }}></div>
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
            )}
        </section>
    );
}

export default ZonaSubida;
