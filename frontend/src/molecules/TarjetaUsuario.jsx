import { LuEllipsis } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import InsigniaEstado from "../atoms/InsigniaEstado";
import InsigniaRol from "../atoms/InsigniaRol";

function TarjetaUsuario({ usuario, alElegir }) {
    return (
        <div className={"usuario estado-" + usuario.estado.toLowerCase()}>
            <Avatar usuario={usuario} />
            <div className="usuario-datos">
                <p className="persona-nombre">{usuario.nombre}</p>
                <div className="insignias">
                    <InsigniaRol rol={usuario.rol} />
                    <InsigniaEstado estado={usuario.estado} />
                </div>
            </div>
            <a href="#opciones" className="mas-opciones" onClick={() => alElegir(usuario)}>
                <LuEllipsis size={22} color="var(--uide-gris)" title="Más opciones" />
            </a>
        </div>
    );
}

export default TarjetaUsuario;
