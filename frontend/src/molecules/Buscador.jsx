import { LuSearch } from "react-icons/lu";

function Buscador({ busqueda, setBusqueda }) {
    return (
        <label className="buscador">
            <LuSearch size={18} color="var(--uide-gris)" />
            <input
                type="text"
                id="buscar-escritorio"
                placeholder="Buscar por título, descripción, autor o categoría…"
                className="solo-escritorio"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
            <input
                type="text"
                id="buscar-movil"
                placeholder="Buscar imágenes…"
                className="solo-movil"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />
        </label>
    );
}

export default Buscador;
