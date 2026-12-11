import Ventana from "../molecules/Ventana";

function VentanaCompartir({ imagen, copiado, alCopiar }) {
    return (
        <Ventana id="compartir">
            <h2>Compartir imagen</h2>
            <p>Copia este enlace para compartir la imagen.</p>
            <input
                className="enlace"
                type="text"
                id="enlace-compartir"
                readOnly
                value={imagen ? location.origin + location.pathname + "?id=" + imagen.id : ""}
            />
            <button type="button" className="boton boton-verde" id="copiar-enlace" onClick={alCopiar}>
                {copiado ? "¡Enlace copiado!" : "Copiar"}
            </button>
        </Ventana>
    );
}

export default VentanaCompartir;
