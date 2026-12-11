// Ventana emergente: fondo oscuro, caja blanca y X para cerrar.
// Es un formulario: al enviarlo llama a alEnviar (si la ventana tiene uno).
function Ventana({ titulo, alCerrar, alEnviar, ancho = "max-w-[380px]", children }) {
    function clicEnElFondo(evento) {
        if (evento.target === evento.currentTarget) {
            alCerrar();
        }
    }

    function enviar(evento) {
        evento.preventDefault();
        if (alEnviar) {
            alEnviar();
        }
    }

    return (
        <div
            className="fixed inset-0 z-30 flex items-center justify-center bg-vino-oscuro/55 p-5"
            onClick={clicEnElFondo}
        >
            <form
                onSubmit={enviar}
                className={
                    "relative flex max-h-[90vh] w-full flex-col gap-3 overflow-y-auto rounded-[20px] bg-white p-7 " +
                    ancho
                }
            >
                <button
                    type="button"
                    aria-label="Cerrar"
                    onClick={alCerrar}
                    className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-2xl text-gris hover:bg-papel hover:text-vino-oscuro"
                >
                    &times;
                </button>
                <h2 className="pr-9 font-titulo text-[26px] leading-tight font-medium">{titulo}</h2>
                {children}
            </form>
        </div>
    );
}

export default Ventana;
