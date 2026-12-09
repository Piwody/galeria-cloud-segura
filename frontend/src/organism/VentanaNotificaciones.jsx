import Avatar from "../atoms/Avatar.jsx";
import Ventana from "../molecules/Ventana.jsx";
import { fechaCorta, hora } from "../servicios/api.js";

function VentanaNotificaciones({ nuevas, onLimpiar }) {
    return (
        <Ventana id="notificaciones">
            <h2>Notificaciones</h2>
            {nuevas.length === 0 ? (
                <p class="notificaciones-vacio">No tienes notificaciones nuevas.</p>
            ) : (
                <div class="lista-notificaciones">
                    {nuevas.slice(0, 20).map((imagen) => (
                        <a
                            key={imagen.id}
                            class="notificacion"
                            href={"../04-detalle-imagen/index.html?id=" + imagen.id}
                        >
                            <Avatar usuario={imagen.usuario} />
                            <span class="notificacion-texto">
                                <strong>{imagen.usuario.nombre}</strong>
                                {" subió «" + imagen.titulo + "»"}
                                <span class="notificacion-fecha">
                                    {fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro)}
                                </span>
                            </span>
                        </a>
                    ))}
                </div>
            )}
            <button type="button" class="boton boton-verde" disabled={nuevas.length === 0} onClick={onLimpiar}>
                Limpiar
            </button>
        </Ventana>
    );
}

export default VentanaNotificaciones;
