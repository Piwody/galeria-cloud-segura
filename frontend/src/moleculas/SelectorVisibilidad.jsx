import { LuGlobe, LuLock } from "react-icons/lu";

const OPCIONES = [
    { valor: "Pública", icono: LuGlobe },
    { valor: "Privada", icono: LuLock },
];

function SelectorVisibilidad({ valor, alCambiar }) {
    return (
        <div className="flex flex-col gap-1.5">
            <p className="text-[13px] font-bold">Visibilidad</p>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-linea bg-white p-1">
                {OPCIONES.map((opcion) => (
                    <button
                        key={opcion.valor}
                        type="button"
                        onClick={() => alCambiar(opcion.valor)}
                        className={
                            "flex cursor-pointer items-center justify-center gap-2 rounded-[10px] py-2.5 text-[13px] font-bold " +
                            (valor === opcion.valor ? "bg-vino-oscuro text-dorado-claro" : "text-gris")
                        }
                    >
                        <opcion.icono size={16} />
                        {opcion.valor}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SelectorVisibilidad;
