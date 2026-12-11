import { FaCircle } from "react-icons/fa";
import { LuEye } from "react-icons/lu";
import BotonMeGusta from "../atoms/BotonMeGusta";
import Skeleton from "../atoms/Skeleton";
import { formatoNumero } from "../servicios/api";

function CabeceraImagen({ imagen, cargando, error, alCambiar }) {
    return (
        <div className="cabecera">
            <div className="insignias">
                <span className="insignia insignia-crema">
                    <FaCircle size={6} color="var(--uide-vino-oscuro)" />
                    <span id="insignia-categoria">{imagen ? imagen.categoria.nombre : "…"}</span>
                </span>
                <span className="insignia insignia-verde">
                    <FaCircle size={6} color="var(--uide-vino)" />
                    <span id="insignia-visibilidad">{imagen ? imagen.visibilidad : "…"}</span>
                </span>
            </div>
            {cargando ? (
                <>
                    <Skeleton clase="skeleton-titulo grande" />
                    <Skeleton clase="skeleton-linea" />
                    <Skeleton clase="skeleton-linea corta" />
                </>
            ) : (
                <>
                    <h1 className="titulo" id="titulo">
                        {error ? "No se pudo cargar la imagen" : imagen.titulo}
                    </h1>
                    <p className="descripcion" id="descripcion">
                        {error ? error : imagen.descripcion}
                    </p>
                </>
            )}
            <div className="estadisticas solo-escritorio">
                <span className="estadistica" id="estadistica-me-gusta">
                    {imagen && <BotonMeGusta imagen={imagen} onCambio={alCambiar} conTexto={true} />}
                </span>
                <span className="estadistica">
                    <LuEye size={16} color="var(--uide-gris)" />
                    <span>
                        <span id="dato-vistas">{imagen ? formatoNumero(imagen.vistas) : "0"}</span> vistas
                    </span>
                </span>
            </div>
        </div>
    );
}

export default CabeceraImagen;
