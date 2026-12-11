import { LuUpload } from "react-icons/lu";
import LogoFlor from "../atoms/LogoFlor";
import Campana from "../molecules/Campana";
import { colorAvatar, iniciales, usuarioActual } from "../servicios/api";

// base: "" en la galería; en otras páginas, la dirección de la galería (ahí están las ventanas)
function EncabezadoPagina({ sobretitulo, titulo, nuevas, base }) {
    const usuario = usuarioActual();

    return (
        <>
            <header className="encabezado solo-escritorio">
                <div>
                    <p className="sobretitulo">{sobretitulo}</p>
                    <h1 className="titulo">{titulo}</h1>
                </div>
                <div className="encabezado-botones">
                    <Campana href={base + "#notificaciones"} clase="boton-redondo" cantidad={nuevas.length} />
                    <a href="../03-registro-imagen/index.html" className="boton boton-verde">
                        <LuUpload size={18} color="white" />
                        Subir imagen
                    </a>
                </div>
            </header>

            <header className="encabezado-movil solo-movil">
                <div className="logo">
                    <LogoFlor size={26} color="var(--uide-vino-oscuro)" />
                    <span className="logo-texto">Muralia</span>
                </div>
                <div className="encabezado-botones">
                    <Campana href={base + "#notificaciones"} clase="boton-transparente" cantidad={nuevas.length} />
                    <a href={base + "#cuenta"} className={"avatar " + colorAvatar(usuario.id) + " avatar-pequeno"}>
                        {iniciales(usuario.nombre)}
                    </a>
                </div>
            </header>
        </>
    );
}

export default EncabezadoPagina;
