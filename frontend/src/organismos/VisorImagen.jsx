import { LuChevronLeft } from "react-icons/lu";
import BotonIcono from "../atoms/BotonIcono";
import Skeleton from "../atoms/Skeleton";

function VisorImagen({ imagen, delAutor, ir }) {
    return (
        <section className="flex flex-col gap-4">
            <div className="relative -mx-4 -mt-6 h-[380px] overflow-hidden bg-linear-to-br from-vino to-dorado-claro md:mx-0 md:mt-0 md:h-[600px] md:rounded-[20px] lg:h-[660px]">
                {imagen ? (
                    <img src={imagen.url} alt={imagen.titulo} className="mx-auto h-full object-contain" />
                ) : (
                    <Skeleton clase="h-full rounded-none" />
                )}
                <div className="absolute top-4 left-4 md:hidden">
                    <BotonIcono titulo="Volver" onClick={() => ir("galeria")}>
                        <LuChevronLeft size={18} />
                    </BotonIcono>
                </div>
            </div>

            {imagen && delAutor.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5">
                    <p className="mr-1 text-xs font-bold text-gris">{"Más de " + imagen.usuario.nombre}</p>
                    {delAutor.map((otra) => (
                        <img
                            key={otra.id}
                            src={otra.url}
                            alt={otra.titulo}
                            title={otra.titulo}
                            onClick={() => ir("detalle", otra.id)}
                            className="h-14 w-14 cursor-pointer rounded-[10px] object-cover hover:opacity-85"
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default VisorImagen;
