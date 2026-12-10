import Avatar from "../atoms/Avatar";
import Ventana from "../molecules/Ventana";
import { fechaCorta, hora } from "../servicios/api";

function VentanaNotificaciones({ nuevas, onLimpiar }) {
    return (
        <Ventana id="notificaciones">
            <h2>Notificaciones</h2>
            {nuevas.length === 0 ? (
                <p className="notificaciones-vacio">No tienes notificaciones nuevas.</p>
            ) : (
                <div className="lista-notificaciones">
                    {nuevas.slice(0, 20).map((imagen) => (
                        <a
                            key={imagen.id}
                            className="notificacion"
                            href={"../04-detalle-imagen/index.html?id=" + imagen.id}
                        >
                            <Avatar usuario={imagen.usuario} />
                            <span className="notificacion-texto">
                                <strong>{imagen.usuario.nombre}</strong>
                                {" subió «" + imagen.titulo + "»"}
                                <span className="notificacion-fecha">
                                    {fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro)}
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
            )}
            <button type="button" className="boton boton-verde" disabled={nuevas.length === 0} onClick={onLimpiar}>
                Limpiar
            </button>
        </Ventana>
    );
}

export default VentanaNotificaciones;
