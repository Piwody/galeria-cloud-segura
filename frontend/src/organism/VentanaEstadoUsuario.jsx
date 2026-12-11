import Ventana from "../molecules/Ventana";

function VentanaEstadoUsuario({ elegido, aviso, alConfirmar }) {
    const suspendido = elegido !== null && elegido.estado === "Suspendido";

    let texto = "";
    if (elegido !== null) {
        texto = suspendido
            ? elegido.nombre + " podrá volver a entrar a la plataforma."
            : elegido.nombre + " no podrá entrar hasta que lo reactives.";
    }

    return (
        <Ventana id="estado">
            <h2 id="estado-titulo">{suspendido ? "¿Reactivar usuario?" : "¿Suspender usuario?"}</h2>
            <p id="estado-texto">{texto}</p>
            <p className="mensaje-error">{aviso}</p>
            <div className="ventana-botones">
                <a href="#" className="boton boton-blanco">
                    Cancelar
                </a>
                <button type="button" className="boton boton-verde" id="confirmar-estado" onClick={alConfirmar}>
                    Confirmar
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaEstadoUsuario;
