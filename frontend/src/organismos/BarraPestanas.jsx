import { LuBookmark, LuHeart, LuLayoutGrid, LuPlus, LuSearch } from "react-icons/lu";

// Barra de abajo que se ve solo en el celular
const PESTANAS = [
    { pagina: "galeria", texto: "Galería", icono: LuLayoutGrid },
    { pagina: "buscar", texto: "Buscar", icono: LuSearch },
    { pagina: "registro" },
    { pagina: "favoritos", texto: "Favoritos", icono: LuHeart },
    { pagina: "guardados", texto: "Guardados", icono: LuBookmark },
];

function BarraPestanas({ pagina, ir }) {
    return (
        <nav className="fixed inset-x-0 bottom-0 z-20 flex h-20 items-center justify-between border-t border-linea bg-white px-[22px] pb-3 md:hidden">
            {PESTANAS.map((pestana) =>
                pestana.pagina === "registro" ? (
                    <button
                        key="registro"
                        type="button"
                        title="Subir imagen"
                        onClick={() => ir("registro")}
                        className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full bg-vino text-dorado-claro"
                    >
                        <LuPlus size={24} />
                    </button>
                ) : (
                    <button
                        key={pestana.pagina}
                        type="button"
                        onClick={() => ir(pestana.pagina === "buscar" ? "galeria" : pestana.pagina)}
                        className={
                            "flex w-[60px] cursor-pointer flex-col items-center gap-1 text-xs " +
                            (pestana.pagina === pagina ? "text-vino-oscuro" : "text-gris")
                        }
                    >
                        <pestana.icono size={22} />
                        {pestana.texto}
                    </button>
                ),
            )}
        </nav>
    );
}

export default BarraPestanas;
