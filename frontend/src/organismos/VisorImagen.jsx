import { LuChevronLeft, LuShare2 } from "react-icons/lu";
import BotonIcono from "../atoms/BotonIcono";
import Skeleton from "../atoms/Skeleton";
import BotonGuardar from "../moleculas/BotonGuardar";
import BotonMeGusta from "../moleculas/BotonMeGusta";
import MasDelAutor from "../moleculas/MasDelAutor";

// La imagen grande; en el celular lleva encima los botones de volver, me gusta, compartir y guardar
function VisorImagen({ imagen, delAutor, ir, alCambiar, alGuardar, alCompartir }) {
    return (
        <section className="flex flex-col gap-4">
            <div className="relative -mx-4 -mt-6 h-[380px] overflow-hidden bg-linear-to-br from-vino to-dorado-claro md:mx-0 md:mt-0 md:h-[600px] md:rounded-[20px] lg:h-[660px]">
                {imagen ? (
                    <img src={imagen.url} alt={imagen.titulo} className="mx-auto h-full object-contain" />
                ) : (
                    <Skeleton clase="h-full rounded-none" />
                )}
                {imagen && (
                    <div className="absolute inset-x-4 top-4 flex justify-between md:hidden">
                        <BotonIcono titulo="Volver" onClick={() => ir("galeria")}>
                            <LuChevronLeft size={18} />
                        </BotonIcono>
                        <div className="flex gap-2">
                            <BotonMeGusta imagen={imagen} alCambiar={alCambiar} soloIcono />
                            <BotonIcono titulo="Compartir" onClick={alCompartir}>
                                <LuShare2 size={18} />
                            </BotonIcono>
                            <BotonGuardar guardada={imagen.guardada} alGuardar={alGuardar} />
                        </div>
                    </div>
                )}
            </div>
            {imagen && <MasDelAutor autor={imagen.usuario.nombre} imagenes={delAutor} ir={ir} />}
        </section>
    );
}

export default VisorImagen;
