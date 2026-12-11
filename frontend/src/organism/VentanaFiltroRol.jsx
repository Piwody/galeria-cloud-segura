import Ventana from "../molecules/Ventana";

function VentanaFiltroRol({ filtroRol, setFiltroRol }) {
    return (
        <Ventana id="filtros">
            <h2>Filtrar por rol</h2>
            <select
                className="boton boton-blanco"
                id="filtro-rol-movil"
                value={filtroRol}
                onChange={(e) => setFiltroRol(e.target.value)}
            >
                <option value="">Todos los roles</option>
                <option>Administrador</option>
                <option>Editor</option>
                <option>Usuario</option>
            </select>
            <a href="#" className="boton boton-verde">
                Listo
            </a>
        </Ventana>
    );
}

export default VentanaFiltroRol;
