import { LuBan, LuCheck, LuPencil, LuTrash2 } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import BotonIcono from "../atoms/BotonIcono";
import Insignia from "../atoms/Insignia";

const COLOR_ROL = { Administrador: "vino", Editor: "dorado", Usuario: "gris" };
const COLOR_ESTADO = { Activo: "vino", Inactivo: "gris", Suspendido: "azul" };

function FilaUsuario({ usuario, alAbrir }) {
    return (
        <tr className="border-t border-linea">
            <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                    <Avatar usuario={usuario} />
                    <div>
                        <p className="font-bold">{usuario.nombre}</p>
                        <p className="text-xs text-gris">{usuario.correo}</p>
                    </div>
                </div>
            </td>
            <td className="px-5">
                <Insignia color={COLOR_ROL[usuario.rol]}>{usuario.rol}</Insignia>
            </td>
            <td className="px-5">
                <Insignia color={COLOR_ESTADO[usuario.estado]} punto>
                    {usuario.estado}
                </Insignia>
            </td>
            <td className="px-5">{usuario.total_imagenes}</td>
            <td className="px-5">
                <div className="flex gap-2">
                    <BotonIcono titulo="Editar" tamano="h-9 w-9" onClick={() => alAbrir("editar", usuario)}>
                        <LuPencil size={18} />
                    </BotonIcono>
                    <BotonIcono
                        titulo={usuario.estado === "Suspendido" ? "Reactivar" : "Suspender"}
                        tamano="h-9 w-9"
                        onClick={() => alAbrir("estado", usuario)}
                    >
                        {usuario.estado === "Suspendido" ? <LuCheck size={18} /> : <LuBan size={18} />}
                    </BotonIcono>
                    <BotonIcono titulo="Eliminar" tamano="h-9 w-9" onClick={() => alAbrir("eliminar", usuario)}>
                        <LuTrash2 size={18} className="text-azul" />
                    </BotonIcono>
                </div>
            </td>
        </tr>
    );
}

export default FilaUsuario;
