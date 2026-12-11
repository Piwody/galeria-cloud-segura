import { LuSearch } from "react-icons/lu";

function FiltrosUsuarios({ busqueda, setBusqueda, filtroRol, setFiltroRol, filtroEstado, setFiltroEstado }) {
    return (
        <div className="herramientas">
            <label className="buscador">
                <LuSearch size={18} color="var(--uide-gris)" />
                <input
                    type="text"
                    id="buscar-escritorio"
                    placeholder="Buscar por nombre o correo…"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </label>
            <select
                className="boton boton-blanco"
                id="filtro-rol"
                value={filtroRol}
                onChange={(e) => setFiltroRol(e.target.value)}
            >
                <option value="">Rol: Todos</option>
                <option>Administrador</option>
                <option>Editor</option>
                <option>Usuario</option>
            </select>
            <select
                className="boton boton-blanco"
                id="filtro-estado"
                value={filtroEstado}
                onChange={(e) => setFiltroEstado(e.target.value)}
            >
                <option value="">Estado: Todos</option>
                <option>Activo</option>
                <option>Inactivo</option>
                <option>Suspendido</option>
            </select>
        </div>
    );
}

export default FiltrosUsuarios;
