import { FaCircle } from "react-icons/fa";
import Avatar from "../atoms/Avatar";
import { fechaCorta } from "../servicios/api";

function AutorImagen({ imagen }) {
    return (
        <div className="bloque">
            <h2 className="bloque-titulo solo-escritorio">Autor</h2>
            <div className="responsable">
                <Avatar usuario={imagen.usuario} />
                <div className="responsable-datos">
                    <p className="responsable-nombre" id="responsable-nombre">
                        {imagen.usuario.nombre}
                    </p>
                    <p className="responsable-detalle">
                        <span className="solo-escritorio" id="responsable-correo">
                            {imagen.usuario.correo}
                        </span>
                        <span className="solo-movil" id="responsable-fecha">
                            {"Autor · " + fechaCorta(imagen.fecha_registro)}
                        </span>
                    </p>
                </div>
                <span className="insignia insignia-verde">
                    <FaCircle className="solo-escritorio" size={6} color="var(--uide-vino)" />
                    <span id="responsable-rol">{imagen.usuario.rol}</span>
                </span>
            </div>
        </div>
    );
}

export default AutorImagen;
