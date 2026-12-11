import Ventana from "../molecules/Ventana";

function VentanaEliminarImagen({ error, alEliminar }) {
    return (
        <Ventana id="eliminar">
            <h2>¿Eliminar imagen?</h2>
            <p>La imagen se quitará de la galería y se borrará del servidor.</p>
            <p className="mensaje-error" id="mensaje-eliminar">
                {error}
            </p>
            <div className="ventana-botones">
                <a href="#" className="boton boton-blanco">
                    Cancelar
                </a>
                <button type="button" className="boton boton-vino" id="confirmar-eliminar" onClick={alEliminar}>
                    Eliminar
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaEliminarImagen;
