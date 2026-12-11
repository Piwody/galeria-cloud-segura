import { LuBell } from "react-icons/lu";

function Campana({ cantidad, onClick, transparente }) {
    return (
        <button
            type="button"
            title="Notificaciones"
            onClick={onClick}
            className={
                "relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-vino-oscuro " +
                (transparente ? "" : "border border-linea bg-white hover:opacity-85")
            }
        >
            <LuBell size={20} />
            {cantidad > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 rounded-full border-2 border-papel bg-azul px-1 text-[10px] leading-4 font-bold text-white">
                    {cantidad > 9 ? "9+" : cantidad}
                </span>
            )}
        </button>
    );
}

export default Campana;
