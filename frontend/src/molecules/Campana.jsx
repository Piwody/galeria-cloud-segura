import { LuBell } from "react-icons/lu";
function Campana({ href, clase, cantidad }) {
    let titulo = "Notificaciones";
    if (cantidad === 1) {
        titulo = "1 notificación nueva";
    } else if (cantidad > 1) {
        titulo = cantidad + " notificaciones nuevas";
    }

    return (
        <a href={href} class={clase + " con-insignia"} title={titulo}>
            <LuBell size={20} color="#013E37" title="Notificaciones" />
            {cantidad > 0 && <span class="insignia-notificaciones">{cantidad > 9 ? "9+" : cantidad}</span>}
        </a>
    );
}

export default Campana;
