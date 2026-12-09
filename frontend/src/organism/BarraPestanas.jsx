// Barra de pestañas de abajo en el celular
function BarraPestanas({ activa, buscarEnEstaPagina }) {
    function claseTab(clave) {
        return clave === activa ? "tab activa" : "tab";
    }

    return (
        <nav class="barra-pestanas solo-movil">
            <a href="../02-galeria-principal/index.html" class={claseTab("galeria")}>
                <img src="img/tab-galeria.svg" alt="" width="22" height="22" />
                Galería
            </a>
            {buscarEnEstaPagina ? (
                <label htmlFor="buscar-movil" class="tab">
                    <img src="img/tab-buscar.svg" alt="" width="22" height="22" />
                    Buscar
                </label>
            ) : (
                <a href="../02-galeria-principal/index.html" class="tab">
                    <img src="img/tab-buscar.svg" alt="" width="22" height="22" />
                    Buscar
                </a>
            )}
            <a href="../03-registro-imagen/index.html" class="tab-subir">
                <img src="img/tab-mas.svg" alt="Subir imagen" width="24" height="24" />
            </a>
            <a href="../07-favoritos/index.html" class={claseTab("favoritos")}>
                <img src="img/tab-favoritos.svg" alt="" width="22" height="22" />
                Favoritos
            </a>
            <a href="../09-guardados/index.html" class={claseTab("guardados")}>
                <img src="img/tab-guardados.svg" alt="" width="22" height="22" />
                Guardados
            </a>
        </nav>
    );
}

export default BarraPestanas;
