import Avatar from "../atoms/Avatar";
import Boton from "../atoms/Boton";
import Ventana from "../moleculas/Ventana";
import { fechaCorta, hora } from "../api";

function VentanaNotificaciones({ nuevas, ir, alLimpiar, alCerrar }) {
    return (
        <Ventana titulo="Notificaciones" alCerrar={alCerrar}>
            {nuevas.length === 0 && <p className="py-3 text-gris">No tienes notificaciones nuevas.</p>}
            <div className="-mx-2 flex max-h-80 flex-col gap-0.5 overflow-y-auto">
                {nuevas.slice(0, 20).map((imagen) => (
                    <button
                        key={imagen.id}
                        type="button"
                        onClick={() => ir("detalle", imagen.id)}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl p-2 text-left text-[13px] text-vino-oscuro hover:bg-papel"
                    >
                        <Avatar usuario={imagen.usuario} tamano="h-8 w-8 text-[11px]" />
                        <span>
                            <strong>{imagen.usuario.nombre}</strong>
                            {" subió «" + imagen.titulo + "»"}
                            <span className="block text-[11px] text-gris">
                                {fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro)}
                            </span>
                        </span>
                    </button>
                ))}
            </div>
            <Boton disabled={nuevas.length === 0} onClick={alLimpiar}>
                Limpiar
            </Boton>
        </Ventana>
    );
}

export default VentanaNotificaciones;
