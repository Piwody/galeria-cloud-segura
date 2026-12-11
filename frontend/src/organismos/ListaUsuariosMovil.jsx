import { LuSlidersHorizontal } from "react-icons/lu";
import BotonIcono from "../atoms/BotonIcono";
import Buscador from "../moleculas/Buscador";
import Chip from "../moleculas/Chip";
import TarjetaUsuario from "../moleculas/TarjetaUsuario";

const PESTANAS = [
    { estado: "", texto: "Todos" },
    { estado: "Activo", texto: "Activos" },
    { estado: "Suspendido", texto: "Suspendidos" },
];

// Lista de usuarios del celular: buscador, pestañas por estado y tarjetas
function ListaUsuariosMovil({
    usuarios,
    total,
    cargando,
    error,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    alAbrir,
}) {
    let aviso = usuarios.length === 0 ? "No hay usuarios para mostrar." : "";
    if (cargando) aviso = "Cargando usuarios…";
    if (error) aviso = error;

    return (
        <section className="flex flex-col gap-3 md:hidden">
            <div className="flex gap-2.5">
                <Buscador valor={busqueda} alCambiar={setBusqueda} placeholder="Buscar usuario…" />
                <BotonIcono titulo="Filtrar por rol" onClick={() => alAbrir("filtros", null)}>
                    <LuSlidersHorizontal size={18} />
                </BotonIcono>
            </div>
            <div className="flex gap-2">
                {PESTANAS.map((pestana) => (
                    <Chip
                        key={pestana.texto}
                        activo={filtroEstado === pestana.estado}
                        onClick={() => setFiltroEstado(pestana.estado)}
                    >
                        {pestana.estado === "" ? "Todos (" + total + ")" : pestana.texto}
                    </Chip>
                ))}
            </div>
            {aviso && <p className="text-gris">{aviso}</p>}
            {usuarios.map((usuario) => (
                <TarjetaUsuario key={usuario.id} usuario={usuario} alAbrir={alAbrir} />
            ))}
        </section>
    );
}

export default ListaUsuariosMovil;
