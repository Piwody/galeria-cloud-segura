// Panel desplegable de filtros: visibilidad, formato, autor y "mostrar solo"
const VISIBILIDADES = [
    ["Todas", "Todas"],
    ["Pública", "Públicas"],
    ["Privada", "Privadas"],
];

const FORMATOS = [
    ["Todos", "Todos"],
    ["JPG", "JPG"],
    ["PNG", "PNG"],
    ["WEBP", "WEBP"],
    ["SVG", "SVG"],
];

function PanelFiltros({ filtros, autores, resultados, cantidad, onCambiar, onLimpiar, onCerrar }) {
    function grupoDeOpciones(titulo, clave, valores) {
        return (
            <div>
                <p class="panel-titulo">{titulo}</p>
                <div class="panel-opciones">
                    {valores.map((valor) => (
                        <button
                            key={valor[0]}
                            type="button"
                            class={filtros[clave] === valor[0] ? "opcion activa" : "opcion"}
                            onClick={() => onCambiar(clave, valor[0])}
                        >
                            {valor[1]}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div class="panel-desplegable">
            {grupoDeOpciones("Visibilidad", "visibilidad", VISIBILIDADES)}
            {grupoDeOpciones("Formato", "formato", FORMATOS)}
            <div>
                <p class="panel-titulo">Autor</p>
                <select value={filtros.autor} onChange={(e) => onCambiar("autor", e.target.value)}>
                    <option value="">Todos los autores</option>
                    {autores.map((autor) => (
                        <option key={autor.id} value={String(autor.id)}>
                            {autor.nombre}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <p class="panel-titulo">Mostrar solo</p>
                <label class="casilla">
                    <input
                        type="checkbox"
                        checked={filtros.meGusta}
                        onChange={(e) => onCambiar("meGusta", e.target.checked)}
                    />
                    Las que me gustan
                </label>
                <label class="casilla">
                    <input
                        type="checkbox"
                        checked={filtros.guardadas}
                        onChange={(e) => onCambiar("guardadas", e.target.checked)}
                    />
                    Las que guardé
                </label>
            </div>
            <div class="panel-pie">
                <button
                    type="button"
                    class="enlace-limpiar"
                    style={{ visibility: cantidad === 0 ? "hidden" : "visible" }}
                    onClick={onLimpiar}
                >
                    Limpiar filtros
                </button>
                <button type="button" class="boton boton-verde" onClick={onCerrar}>
                    {"Ver " + resultados + (resultados === 1 ? " imagen" : " imágenes")}
                </button>
            </div>
        </div>
    );
}

export default PanelFiltros;
