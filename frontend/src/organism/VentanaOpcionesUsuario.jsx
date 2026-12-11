import Ventana from "../molecules/Ventana";

function VentanaOpcionesUsuario({ elegido }) {
    const suspendido = elegido !== null && elegido.estado === "Suspendido";

    return (
        <Ventana id="opciones">
            <h2 id="opciones-titulo">{elegido ? elegido.nombre : "Opciones"}</h2>
            <a href="#editar" className="boton boton-blanco">
                Editar
            </a>
            <a href="#estado" className="boton boton-blanco" id="opciones-estado">
                {suspendido ? "Reactivar" : "Suspender"}
            </a>
            <a href="#eliminar" className="boton boton-vino">
                Eliminar
            </a>
            <a href="#" className="boton boton-blanco">
                Cerrar
            </a>
        </Ventana>
    );
}

export default VentanaOpcionesUsuario;
