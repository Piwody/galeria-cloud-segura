import { LuBan, LuCheck, LuPencil, LuTrash2 } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import InsigniaEstado from "../atoms/InsigniaEstado";
import InsigniaRol from "../atoms/InsigniaRol";

function FilaUsuario({ usuario, alElegir }) {
    return (
        <tr>
            <td>
                <div className="persona">
                    <Avatar usuario={usuario} />
                    <div>
                        <p className="persona-nombre">{usuario.nombre}</p>
                        <p className="persona-correo">{usuario.correo}</p>
                    </div>
                </div>
            </td>
            <td>
                <InsigniaRol rol={usuario.rol} />
            </td>
            <td>
                <InsigniaEstado estado={usuario.estado} />
            </td>
            <td className="total-imagenes">{usuario.total_imagenes}</td>
            <td>
                <div className="acciones">
                    <a href="#editar" className="boton-icono editar" onClick={() => alElegir(usuario)}>
                        <LuPencil size={18} color="var(--uide-vino-oscuro)" title="Editar" />
                    </a>
                    <a href="#estado" className="boton-icono cambiar-estado" onClick={() => alElegir(usuario)}>
                        {usuario.estado === "Suspendido" ? (
                            <LuCheck size={18} color="var(--uide-vino-oscuro)" title="Reactivar" />
                        ) : (
                            <LuBan size={18} color="var(--uide-vino-oscuro)" title="Suspender" />
                        )}
                    </a>
                    <a
                        href="#eliminar"
                        className="boton-icono boton-icono-vino eliminar"
                        onClick={() => alElegir(usuario)}
                    >
                        <LuTrash2 size={18} color="var(--uide-azul)" title="Eliminar" />
                    </a>
                </div>
            </td>
        </tr>
    );
}

export default FilaUsuario;
