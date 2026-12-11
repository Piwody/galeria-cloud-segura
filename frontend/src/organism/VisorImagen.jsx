import { LuChevronLeft, LuShare2 } from "react-icons/lu";
import BotonGuardar from "../atoms/BotonGuardar";
import BotonMeGusta from "../atoms/BotonMeGusta";
import Skeleton from "../atoms/Skeleton";
import MasDelAutor from "../molecules/MasDelAutor";

function VisorImagen({ imagen, cargando, guardada, alCambiar, alGuardar, delAutor }) {
    return (
        <section className="visor">
            <div className="imagen-principal">
                {cargando && <Skeleton clase="skeleton-visor" />}
                {imagen && <img className="imagen-principal-img" id="imagen" src={imagen.url} alt={imagen.titulo} />}

                <div className="acciones-flotantes solo-movil">
                    <a href="../02-galeria-principal/index.html" className="boton-icono">
                        <LuChevronLeft size={18} color="var(--uide-vino-oscuro)" title="Volver" />
                    </a>
                    <div className="acciones-flotantes-derecha">
                        {imagen && (
                            <BotonMeGusta imagen={imagen} onCambio={alCambiar} clase="boton-icono" soloIcono={true} />
                        )}
                        <a href="#compartir" className="boton-icono">
                            <LuShare2 size={18} color="var(--uide-vino-oscuro)" title="Compartir" />
                        </a>
                        <BotonGuardar guardada={guardada} alGuardar={alGuardar} conTexto={false} />
                    </div>
                </div>
            </div>

            <MasDelAutor imagen={imagen} delAutor={delAutor} />
        </section>
    );
}

export default VisorImagen;
