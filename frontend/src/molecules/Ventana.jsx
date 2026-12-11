import { cerrarVentana } from "../servicios/api";

function Ventana({ id, onSubmit, children }) {
    // Clic en el fondo oscuro (no en la caja) cierra la ventana
    function clicEnElFondo(evento) {
        if (evento.target === evento.currentTarget) {
            cerrarVentana();
        }
    }

    const botonCerrar = (
        <button type="button" className="ventana-x" aria-label="Cerrar" onClick={cerrarVentana}>
            &times;
        </button>
    );

    return (
        <section id={id} className="ventana" onClick={clicEnElFondo}>
            {onSubmit ? (
                <form className="ventana-caja" onSubmit={onSubmit}>
                    {botonCerrar}
                    {children}
                </form>
            ) : (
                <div className="ventana-caja">
                    {botonCerrar}
                    {children}
                </div>
            )}
        </section>
    );
}

export default Ventana;
