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
