import { LuSearch, LuSlidersHorizontal } from "react-icons/lu";
import TarjetaUsuario from "../molecules/TarjetaUsuario";

function ListaUsuariosMovil({ usuarios, total, cargando, error, busqueda, setBusqueda, alElegir }) {
    let aviso = usuarios.length === 0 ? "No hay usuarios para mostrar." : "";
    if (cargando) {
        aviso = "Cargando usuarios…";
    } else if (error) {
        aviso = error;
    }

    return (
        <section className="lista solo-movil">
            <div className="busqueda-movil">
                <label className="buscador">
                    <LuSearch size={18} color="var(--uide-gris)" />
                    <input
                        type="text"
                        id="buscar-movil"
                        placeholder="Buscar usuario…"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </label>
                <a href="#filtros" className="boton-icono boton-icono-grande">
                    <LuSlidersHorizontal size={18} color="var(--uide-vino-oscuro)" title="Filtros" />
                </a>
            </div>

            <input type="radio" name="estado" id="ver-todos" className="filtro" defaultChecked />
            <input type="radio" name="estado" id="ver-activos" className="filtro" />
            <input type="radio" name="estado" id="ver-suspendidos" className="filtro" />

            <div className="pestanas">
                <label htmlFor="ver-todos" className="pestana">
                    Todos (<span id="cuenta-todos">{total}</span>)
                </label>
                <label htmlFor="ver-activos" className="pestana">
                    Activos
                </label>
                <label htmlFor="ver-suspendidos" className="pestana">
                    Suspendidos
                </label>
            </div>

            <p className="aviso" id="aviso-movil">
                {aviso}
            </p>
            <div className="tarjetas" id="tarjetas">
                {usuarios.map((usuario) => (
                    <TarjetaUsuario key={usuario.id} usuario={usuario} alElegir={alElegir} />
                ))}
            </div>
        </section>
    );
}

export default ListaUsuariosMovil;
