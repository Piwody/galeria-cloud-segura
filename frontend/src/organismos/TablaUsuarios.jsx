import Skeleton from "../atoms/Skeleton";
import Buscador from "../moleculas/Buscador";
import FilaUsuario from "../moleculas/FilaUsuario";

const COLUMNAS = ["Usuario", "Rol", "Estado", "Imágenes", "Acciones"];
const SELECT = "h-[46px] rounded-xl border border-linea bg-white px-5 font-bold text-vino-oscuro";

function TablaUsuarios({
    usuarios,
    total,
    cargando,
    error,
    busqueda,
    setBusqueda,
    filtroRol,
    setFiltroRol,
    filtroEstado,
    setFiltroEstado,
    alAbrir,
}) {
    let pie = "Mostrando " + usuarios.length + " de " + total + " usuarios";
    if (cargando) pie = "Cargando usuarios…";
    if (error) pie = error;

    return (
        <section className="overflow-hidden rounded-[20px] border border-linea bg-white">
            <div className="flex flex-col gap-3 p-4 md:flex-row">
                <Buscador valor={busqueda} alCambiar={setBusqueda} placeholder="Buscar por nombre o correo…" />
                <select value={filtroRol} onChange={(e) => setFiltroRol(e.target.value)} className={SELECT}>
                    <option value="">Rol: Todos</option>
                    <option>Administrador</option>
                    <option>Editor</option>
                    <option>Usuario</option>
                </select>
                <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)} className={SELECT}>
                    <option value="">Estado: Todos</option>
                    <option>Activo</option>
                    <option>Inactivo</option>
                    <option>Suspendido</option>
                </select>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left">
                    <thead className="bg-papel text-[11px] tracking-[1.3px] text-gris uppercase">
                        <tr>
                            {COLUMNAS.map((columna) => (
                                <th key={columna} className="px-5 py-3.5 font-bold">
                                    {columna}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {cargando &&
                            [1, 2, 3, 4, 5].map((n) => (
                                <tr key={n} className="border-t border-linea">
                                    <td colSpan="5" className="px-5 py-3">
                                        <Skeleton clase="h-10 w-full" />
                                    </td>
                                </tr>
                            ))}
                        {!cargando &&
                            usuarios.map((usuario) => (
                                <FilaUsuario key={usuario.id} usuario={usuario} alAbrir={alAbrir} />
                            ))}
                    </tbody>
                </table>
            </div>
            <p className={"border-t border-linea px-5 py-4 text-xs " + (error ? "text-red-700" : "text-gris")}>{pie}</p>
        </section>
    );
}

export default TablaUsuarios;
