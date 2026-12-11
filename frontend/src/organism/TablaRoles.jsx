import { LuCheck } from "react-icons/lu";

function TablaRoles({ roles }) {
    return (
        <section className="tabla solo-escritorio">
            <h2 className="tabla-titulo">Roles y permisos</h2>
            <table>
                <tbody>
                    <tr>
                        <th>Rol</th>
                        <th>Ver, descargar y guardar</th>
                        <th>Editar sus imágenes</th>
                        <th>Eliminar cualquier imagen</th>
                        <th>Gestionar usuarios</th>
                    </tr>
                    {roles.map((fila) => (
                        <tr key={fila.rol}>
                            <td>
                                <span className={"insignia " + fila.insignia}>{fila.rol}</span>
                            </td>
                            {fila.permisos.map((permitido, numero) =>
                                permitido ? (
                                    <td key={numero}>
                                        <LuCheck size={18} color="var(--uide-vino-oscuro)" title="Sí" />
                                    </td>
                                ) : (
                                    <td key={numero} className="acceso">
                                        —
                                    </td>
                                ),
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default TablaRoles;
