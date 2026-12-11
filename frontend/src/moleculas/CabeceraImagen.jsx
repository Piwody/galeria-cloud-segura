import { LuEye } from "react-icons/lu";
import Insignia from "../atoms/Insignia";
import Skeleton from "../atoms/Skeleton";
import BotonMeGusta from "./BotonMeGusta";

// Categoría, visibilidad, título, descripción, me gusta y vistas
function CabeceraImagen({ imagen, error, alCambiar }) {
    if (error) {
        return (
            <div>
                <h1 className="font-titulo text-4xl">No se pudo cargar la imagen</h1>
                <p className="mt-3 text-red-700">{error}</p>
            </div>
        );
    }

    if (!imagen) {
        return (
            <div className="flex flex-col gap-3">
                <Skeleton clase="h-6 w-40 rounded-full" />
                <Skeleton clase="h-8 w-4/5" />
                <Skeleton clase="h-2.5 w-full" />
                <Skeleton clase="h-2.5 w-3/5" />
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <div className="flex gap-2">
                <Insignia color="dorado" punto>
                    {imagen.categoria.nombre}
                </Insignia>
                <Insignia color="vino" punto>
                    {imagen.visibilidad}
                </Insignia>
            </div>
            <h1 className="font-titulo text-[28px] leading-tight md:text-4xl">{imagen.titulo}</h1>
            <p className="text-gris md:text-[15px]">{imagen.descripcion}</p>
            <div className="hidden items-center gap-5 text-[13px] text-gris md:flex">
                <BotonMeGusta imagen={imagen} alCambiar={alCambiar} conTexto />
                <span className="flex items-center gap-1.5">
                    <LuEye size={16} />
                    {imagen.vistas + " vistas"}
                </span>
            </div>
        </div>
    );
}

export default CabeceraImagen;
