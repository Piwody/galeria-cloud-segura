import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// Ruta "Galería > Subir imagen" y título de la página de registro
function EncabezadoRegistro({ editando, ir }) {
    return (
        <>
            <nav className="hidden items-center gap-2 text-[13px] md:flex">
                <button type="button" onClick={() => ir("galeria")} className="cursor-pointer text-gris">
                    Galería
                </button>
                <LuChevronRight size={14} className="text-gris" />
                <strong className="text-vino-oscuro">{editando ? "Editar imagen" : "Subir imagen"}</strong>
            </nav>
            <header className="flex items-center gap-3">
                <button
                    type="button"
                    title="Volver"
                    onClick={() => ir("galeria")}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border border-linea bg-white text-vino-oscuro md:hidden"
                >
                    <LuChevronLeft size={18} />
                </button>
                <div>
                    <h1 className="font-titulo text-[28px] leading-tight md:text-4xl">
                        {editando && "Editar imagen"}
                        {!editando && <span className="md:hidden">Registrar imagen</span>}
                        {!editando && <span className="hidden md:inline">Registrar nueva imagen</span>}
                    </h1>
                    <p className="mt-2 hidden text-gris md:block">
                        Completa la información para publicar tu imagen en la galería.
                    </p>
                </div>
            </header>
        </>
    );
}

export default EncabezadoRegistro;
