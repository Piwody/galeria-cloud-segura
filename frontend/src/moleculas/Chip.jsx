// Botón redondo para elegir una opción (categorías, filtros, pestañas)
function Chip({ activo, onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={
                "cursor-pointer rounded-full border px-4 py-[7px] text-xs font-bold whitespace-nowrap " +
                (activo
                    ? "border-vino-oscuro bg-vino-oscuro text-dorado-claro"
                    : "border-linea bg-white text-vino-oscuro hover:border-vino")
            }
        >
            {children}
        </button>
    );
}

export default Chip;
