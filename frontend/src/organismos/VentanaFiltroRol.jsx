import Boton from "../atoms/Boton";
import Ventana from "../moleculas/Ventana";

function VentanaFiltroRol({ filtroRol, setFiltroRol, alCerrar }) {
    return (
        <Ventana titulo="Filtrar por rol" alCerrar={alCerrar}>
            <select
                value={filtroRol}
                onChange={(e) => setFiltroRol(e.target.value)}
                className="h-12 rounded-xl border border-linea bg-white px-3.5 font-bold text-vino-oscuro"
            >
                <option value="">Todos los roles</option>
                <option>Administrador</option>
                <option>Editor</option>
                <option>Usuario</option>
            </select>
            <Boton onClick={alCerrar}>Listo</Boton>
        </Ventana>
    );
}

export default VentanaFiltroRol;
