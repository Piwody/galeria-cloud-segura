import { LuFile, LuUpload } from "react-icons/lu";
import ArchivoElegido from "../moleculas/ArchivoElegido";

// Paso 1: elegir la imagen. El input de archivo tapa toda la zona, así también se puede arrastrar y soltar.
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
                    <span className="mb-2 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-vino text-dorado-claro md:h-16 md:w-16">
                        <LuUpload size={24} />
                    </span>
                    <p className="font-bold md:font-titulo md:text-lg">
                        <span className="md:hidden">Toca para elegir una imagen</span>
                        <span className="hidden md:inline">Arrastra y suelta tu imagen aquí</span>
                    </p>
                    <p className="hidden text-gris md:block">o</p>
                    <span className="hidden items-center gap-2 rounded-xl border border-linea bg-white px-5 py-3 font-bold md:flex">
                        <LuFile size={18} />
                        Seleccionar archivo
                    </span>
                    <p className="text-xs text-gris">Formatos permitidos: JPG, PNG, WEBP · Tamaño máximo 10 MB</p>
                </div>
            )}
            {vista.url && (
                <ArchivoElegido
                    vista={vista}
                    estado={estado}
                    editando={editando}
                    enviando={enviando}
                    alQuitar={alQuitar}
                />
            )}
        </section>
    );
}

export default ZonaSubida;
