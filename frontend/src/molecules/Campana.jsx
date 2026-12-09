// Botón de notificaciones con el número de imágenes nuevas
function Campana({ href, clase, cantidad }) {
    let titulo = "Notificaciones";
    if (cantidad === 1) {
        titulo = "1 notificación nueva";
    } else if (cantidad > 1) {
        titulo = cantidad + " notificaciones nuevas";
    }

    return (
        <a href={href} class={clase + " con-insignia"} title={titulo}>
            <img src="img/campana.svg" alt="Notificaciones" width="20" height="20" />
            {cantidad > 0 && <span class="insignia-notificaciones">{cantidad > 9 ? "9+" : cantidad}</span>}
        </a>
    );
}

export default Campana;
