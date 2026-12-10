import { LuBookmark, LuHeart, LuLayoutGrid, LuPlus, LuSearch } from "react-icons/lu";
function BarraPestanas({ activa, buscarEnEstaPagina }) {
    function colorTab(clave) {
        return clave === activa ? "var(--uide-vino-oscuro)" : "var(--uide-gris)";
    }

    function claseTab(clave) {
        return clave === activa ? "tab activa" : "tab";
    }

    return (
        <nav className="barra-pestanas solo-movil">
            <a href="../02-galeria-principal/index.html" className={claseTab("galeria")}>
                <LuLayoutGrid size={22} color={colorTab("galeria")} />
                Galería
            </a>
            {buscarEnEstaPagina ? (
                <label htmlFor="buscar-movil" className="tab">
                    <LuSearch size={22} color="var(--uide-gris)" />
                    Buscar
                </label>
            ) : (
                <a href="../02-galeria-principal/index.html" className="tab">
                    <LuSearch size={22} color="var(--uide-gris)" />
                    Buscar
                </a>
            )}
            <a href="../03-registro-imagen/index.html" className="tab-subir">
                <LuPlus size={24} color="var(--uide-dorado-claro)" title="Subir imagen" />
            </a>
            <a href="../07-favoritos/index.html" className={claseTab("favoritos")}>
                <LuHeart size={22} color={colorTab("favoritos")} />
                Favoritos
            </a>
            <a href="../09-guardados/index.html" className={claseTab("guardados")}>
                <LuBookmark size={22} color={colorTab("guardados")} />
                Guardados
            </a>
        </nav>
    );
}

export default BarraPestanas;
