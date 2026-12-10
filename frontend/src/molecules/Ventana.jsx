import { useEffect } from "react";
import { cerrarVentana } from "../servicios/api";

function Ventana({ id, onSubmit, children }) {
    useEffect(() => {
        function conEscape(evento) {
            if (evento.key === "Escape" && location.hash === "#" + id) {
                cerrarVentana();
            }
        }
        document.addEventListener("keydown", conEscape);
        return () => document.removeEventListener("keydown", conEscape);
    }, [id]);

    function clicEnElFondo(evento) {
        if (evento.target === evento.currentTarget) {
            cerrarVentana();
        }
    }

    const botonCerrar = (
        <button type="button" class="ventana-x" aria-label="Cerrar" onClick={cerrarVentana}>
            &times;
        </button>
    );

    return (
        <section id={id} class="ventana" onClick={clicEnElFondo}>
            {onSubmit ? (
                <form class="ventana-caja" onSubmit={onSubmit}>
                    {botonCerrar}
                    {children}
                </form>
            ) : (
                <div class="ventana-caja">
                    {botonCerrar}
                    {children}
                </div>
            )}
        </section>
    );
}

export default Ventana;
