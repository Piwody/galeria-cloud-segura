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
                <p className="panel-titulo">{titulo}</p>
                <div className="panel-opciones">
                    {valores.map((valor) => (
                        <button
                            key={valor[0]}
                            type="button"
                            className={filtros[clave] === valor[0] ? "opcion activa" : "opcion"}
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
        <div className="panel-desplegable">
            {grupoDeOpciones("Visibilidad", "visibilidad", VISIBILIDADES)}
            {grupoDeOpciones("Formato", "formato", FORMATOS)}
            <div>
                <p className="panel-titulo">Autor</p>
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
                <p className="panel-titulo">Mostrar solo</p>
                <label className="casilla">
                    <input
                        type="checkbox"
                        checked={filtros.meGusta}
                        onChange={(e) => onCambiar("meGusta", e.target.checked)}
                    />
                    Las que me gustan
                </label>
                <label className="casilla">
                    <input
                        type="checkbox"
                        checked={filtros.guardadas}
                        onChange={(e) => onCambiar("guardadas", e.target.checked)}
                    />
                    Las que guardé
                </label>
            </div>
            <div className="panel-pie">
                <button
                    type="button"
                    className="enlace-limpiar"
                    style={{ visibility: cantidad === 0 ? "hidden" : "visible" }}
                    onClick={onLimpiar}
                >
                    Limpiar filtros
                </button>
                <button type="button" className="boton boton-verde" onClick={onCerrar}>
                    {"Ver " + resultados + (resultados === 1 ? " imagen" : " imágenes")}
                </button>
            </div>
        </div>
    );
}

export default PanelFiltros;
