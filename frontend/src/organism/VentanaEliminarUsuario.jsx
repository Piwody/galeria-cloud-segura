import Ventana from "../molecules/Ventana";

function VentanaEliminarUsuario({ elegido, aviso, alConfirmar }) {
    return (
        <Ventana id="eliminar">
            <h2>¿Eliminar usuario?</h2>
            <p id="eliminar-texto">
                {elegido ? "La cuenta de " + elegido.nombre + " se borrará de la base de datos." : ""}
            </p>
            <p className="mensaje-error">{aviso}</p>
            <div className="ventana-botones">
                <a href="#" className="boton boton-blanco">
                    Cancelar
                </a>
                <button type="button" className="boton boton-vino" id="confirmar-eliminar" onClick={alConfirmar}>
                    Eliminar
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaEliminarUsuario;
