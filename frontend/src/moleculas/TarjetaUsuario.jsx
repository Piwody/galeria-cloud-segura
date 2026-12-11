import { LuEllipsis } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import InsigniasUsuario from "./InsigniasUsuario";

function TarjetaUsuario({ usuario, alAbrir }) {
    return (
        <div className="flex items-center gap-3 rounded-2xl border border-linea bg-white p-3.5">
            <Avatar usuario={usuario} />
            <div className="flex-1">
                <p className="font-bold">{usuario.nombre}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <InsigniasUsuario usuario={usuario} tipo="rol" />
                    <InsigniasUsuario usuario={usuario} tipo="estado" />
                </div>
            </div>
            <button
                type="button"
                title="Más opciones"
                onClick={() => alAbrir("opciones", usuario)}
                className="cursor-pointer text-gris"
            >
                <LuEllipsis size={22} />
            </button>
        </div>
    );
}

export default TarjetaUsuario;
