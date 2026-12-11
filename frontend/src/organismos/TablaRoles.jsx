import { LuCheck } from "react-icons/lu";
import Insignia from "../atoms/Insignia";

const PERMISOS = ["Ver, descargar y guardar", "Editar sus imágenes", "Eliminar cualquier imagen", "Gestionar usuarios"];

const ROLES = [
    {
        rol: "Administrador",
        color: "vino",
        permisos: [true, true, true, true],
        resumen: "Además, eliminar cualquier imagen y gestionar usuarios",
    },
    {
        rol: "Editor",
        color: "dorado",
        permisos: [true, true, false, false],
        resumen: "Además, editar sus propias imágenes",
    },
    { rol: "Usuario", color: "gris", permisos: [true, false, false, false], resumen: "Ver, descargar y guardar" },
];

// Qué puede hacer cada rol: tabla en la computadora y lista en el celular
function TablaRoles() {
    return (
        <section className="overflow-hidden md:rounded-[20px] md:border md:border-linea md:bg-white">
            <h2 className="mb-3 text-[11px] font-bold tracking-[1.3px] text-vino uppercase md:mb-0 md:px-5 md:py-4 md:font-titulo md:text-xl md:font-medium md:tracking-normal md:text-texto md:normal-case">
                Roles y permisos
            </h2>
            <table className="hidden w-full text-left md:table">
                <thead className="bg-papel text-[11px] tracking-[1.3px] text-gris uppercase">
                    <tr>
                        <th className="px-5 py-3.5">Rol</th>
                        {PERMISOS.map((permiso) => (
                            <th key={permiso} className="px-5 py-3.5">
                                {permiso}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {ROLES.map((fila) => (
                        <tr key={fila.rol} className="border-t border-linea">
                            <td className="px-5 py-3">
                                <Insignia color={fila.color}>{fila.rol}</Insignia>
                            </td>
                            {fila.permisos.map((permitido, numero) => (
                                <td key={numero} className="px-5 text-gris">
                                    {permitido ? <LuCheck size={18} className="text-vino-oscuro" title="Sí" /> : "—"}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="flex flex-col gap-2 md:hidden">
                {ROLES.map((fila) => (
                    <div
                        key={fila.rol}
                        className="flex flex-col items-start gap-1.5 rounded-2xl border border-linea bg-white p-3.5"
                    >
                        <Insignia color={fila.color}>{fila.rol}</Insignia>
                        <p className="text-xs text-gris">{fila.resumen}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TablaRoles;
