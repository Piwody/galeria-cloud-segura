import { LuChevronDown } from "react-icons/lu";
import Boton from "../atoms/Boton";
import { ORDENES } from "../filtros";

function MenuOrden({ abierto, alAbrir, orden, alElegir }) {
    const actual = ORDENES.find((opcion) => opcion.clave === orden);

    return (
        <div className="relative hidden md:block">
            <Boton color="blanco" onClick={alAbrir}>
                <LuChevronDown size={18} />
                {actual.texto}
            </Boton>
            {abierto && (
                <div className="absolute top-[calc(100%+8px)] right-0 z-20 flex w-[220px] flex-col gap-0.5 rounded-2xl border border-linea bg-white p-2 shadow-xl">
                    {ORDENES.map((opcion) => (
                        <button
                            key={opcion.clave}
                            type="button"
                            onClick={() => alElegir(opcion.clave)}
                            className={
                                "cursor-pointer rounded-[10px] px-3 py-2 text-left text-[13px] text-vino-oscuro " +
                                (opcion.clave === orden ? "bg-dorado-claro font-bold" : "hover:bg-papel")
                            }
                        >
                            {opcion.texto}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MenuOrden;
