import { LuBookmark, LuHeart, LuLayoutGrid, LuPlus, LuSearch } from "react-icons/lu";
function BarraPestanas({ activa, buscarEnEstaPagina }) {
    function colorTab(clave) {
        return clave === activa ? "#013E37" : "#5E6F6B";
    }

    function claseTab(clave) {
        return clave === activa ? "tab activa" : "tab";
    }

    return (
        <nav class="barra-pestanas solo-movil">
            <a href="../02-galeria-principal/index.html" class={claseTab("galeria")}>
                <LuLayoutGrid size={22} color={colorTab("galeria")} />
                Galería
            </a>
            {buscarEnEstaPagina ? (
                <label htmlFor="buscar-movil" class="tab">
                    <LuSearch size={22} color="#5E6F6B" />
                    Buscar
                </label>
            ) : (
                <a href="../02-galeria-principal/index.html" class="tab">
                    <LuSearch size={22} color="#5E6F6B" />
                    Buscar
                </a>
            )}
            <a href="../03-registro-imagen/index.html" class="tab-subir">
                <LuPlus size={24} color="#FFEFB3" title="Subir imagen" />
            </a>
            <a href="../07-favoritos/index.html" class={claseTab("favoritos")}>
                <LuHeart size={22} color={colorTab("favoritos")} />
                Favoritos
            </a>
            <a href="../09-guardados/index.html" class={claseTab("guardados")}>
                <LuBookmark size={22} color={colorTab("guardados")} />
                Guardados
            </a>
        </nav>
    );
}

export default BarraPestanas;
