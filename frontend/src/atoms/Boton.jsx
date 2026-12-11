const COLORES = {
    vino: "bg-vino text-white",
    oscuro: "bg-vino-oscuro text-dorado-claro",
    blanco: "border border-linea bg-white text-vino-oscuro",
    dorado: "bg-dorado-claro text-vino-oscuro",
    azul: "bg-azul text-white",
};

function Boton({ color = "vino", tipo = "button", onClick, disabled, clase = "", children }) {
    return (
        <button
            type={tipo}
            onClick={onClick}
            disabled={disabled}
            className={
                "flex cursor-pointer items-center justify-center gap-2 rounded-[10px] px-5 py-3 font-bold whitespace-nowrap " +
                "hover:opacity-85 disabled:cursor-default disabled:opacity-50 " +
                COLORES[color] +
                " " +
                clase
            }
        >
            {children}
        </button>
    );
}

export default Boton;
