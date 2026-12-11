import { LuSearch } from "react-icons/lu";

function Buscador({ valor, alCambiar, placeholder }) {
    return (
        <label className="relative flex-1">
            <LuSearch size={18} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gris" />
            <input
                type="text"
                placeholder={placeholder}
                value={valor}
                onChange={(e) => alCambiar(e.target.value)}
                className="h-[46px] w-full rounded-xl border border-linea bg-white pr-3.5 pl-10 text-vino-oscuro outline-none placeholder:text-gris focus:border-2 focus:border-dorado"
            />
        </label>
    );
}

export default Buscador;
