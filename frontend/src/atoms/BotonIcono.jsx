// Botón cuadrado solo con un ícono
function BotonIcono({ titulo, onClick, tamano = "h-11 w-11", clase = "", children }) {
    return (
        <button
            type="button"
            title={titulo}
            aria-label={titulo}
            onClick={onClick}
            className={
                "relative flex shrink-0 cursor-pointer items-center justify-center border border-linea bg-white text-vino-oscuro hover:opacity-85 " +
                tamano +
                " rounded-xl " +
                clase
            }
        >
            {children}
        </button>
    );
}

export default BotonIcono;
