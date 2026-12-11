import { LuGlobe, LuLock } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import Insignia from "../atoms/Insignia";
import BotonMeGusta from "./BotonMeGusta";

function TarjetaImagen({ imagen, altura, ir, alCambiar }) {
    return (
        <article
            onClick={() => ir("detalle", imagen.id)}
            className="mb-3.5 flex cursor-pointer break-inside-avoid flex-col overflow-hidden rounded-2xl border border-linea bg-white hover:border-vino md:mb-5"
        >
            <img src={imagen.url} alt={imagen.titulo} className={"w-full object-cover " + altura} />
            <div className="flex flex-col gap-2.5 p-3.5">
                <h2 className="leading-snug font-bold">{imagen.titulo}</h2>
                {imagen.descripcion && (
                    <p className="line-clamp-2 text-xs leading-snug text-gris">{imagen.descripcion}</p>
                )}
                <div className="flex items-center justify-between gap-2">
                    <Insignia color="dorado" punto>
                        {imagen.categoria.nombre}
                    </Insignia>
                    {imagen.visibilidad === "Privada" ? (
                        <LuLock size={16} className="text-gris" title="Privada" />
                    ) : (
                        <LuGlobe size={16} className="text-gris" title="Pública" />
                    )}
                </div>
                <div className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-xs text-gris">
                        <Avatar usuario={imagen.usuario} tamano="h-7 w-7 text-[11px]" />
                        <span className="truncate">{imagen.usuario.nombre}</span>
                    </span>
                    <BotonMeGusta imagen={imagen} alCambiar={alCambiar} />
                </div>
            </div>
        </article>
    );
}

export default TarjetaImagen;
