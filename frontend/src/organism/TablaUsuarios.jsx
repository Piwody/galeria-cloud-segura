import FilaSkeleton from "../molecules/FilaSkeleton";
import FilaUsuario from "../molecules/FilaUsuario";

function TablaUsuarios({ usuarios, total, cargando, error, alElegir, children }) {
    let mostrando = "Mostrando " + usuarios.length + " de " + total + " usuarios";
    if (cargando) {
        mostrando = "Cargando usuarios…";
    } else if (error) {
        mostrando = error;
    }

    return (
        <section className="tabla solo-escritorio">
            {children}

            <table>
                <thead>
                    <tr>
                        <th>Usuario</th>
                        <th className="col-rol">Rol</th>
                        <th className="col-estado">Estado</th>
                        <th className="col-imagenes">Imágenes</th>
                        <th className="col-acciones">Acciones</th>
                    </tr>
                </thead>
                <tbody id="filas">
                    {cargando && [1, 2, 3, 4, 5].map((n) => <FilaSkeleton key={n} />)}
                    {!cargando &&
                        usuarios.map((usuario) => (
                            <FilaUsuario key={usuario.id} usuario={usuario} alElegir={alElegir} />
                        ))}
                </tbody>
            </table>

            <div className="paginacion">
                <p id="mostrando">{mostrando}</p>
            </div>
        </section>
    );
}

export default TablaUsuarios;
