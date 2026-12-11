import { LuDownload, LuPencil, LuShare2, LuTrash2 } from "react-icons/lu";
import Boton from "../atoms/Boton";
import BotonIcono from "../atoms/BotonIcono";
import BotonGuardar from "../moleculas/BotonGuardar";

// Descargar, compartir y guardar; editar y eliminar solo los ve el autor
function BotonesImagen({ imagen, esAutor, descargando, alDescargar, alCompartir, alGuardar, alEditar, alEliminar }) {
    return (
        <div className="flex flex-col gap-3">
            <h2 className="hidden text-[11px] font-bold tracking-[1.3px] text-gris uppercase md:block">
                Acciones disponibles
            </h2>
            <div className="flex gap-2">
                <Boton color="oscuro" clase="flex-1 md:flex-none" disabled={descargando} onClick={alDescargar}>
                    <LuDownload size={18} />
                    {descargando ? "Descargando…" : "Descargar"}
                </Boton>
                <Boton color="blanco" clase="hidden md:flex" onClick={alCompartir}>
                    <LuShare2 size={18} />
                    Compartir
                </Boton>
                <span className="hidden md:block">
                    <BotonGuardar guardada={imagen.guardada} alGuardar={alGuardar} conTexto />
                </span>
                {esAutor && (
                    <BotonIcono titulo="Editar" clase="md:hidden" onClick={alEditar}>
                        <LuPencil size={18} />
                    </BotonIcono>
                )}
                {esAutor && (
                    <BotonIcono titulo="Eliminar" clase="md:hidden" onClick={alEliminar}>
                        <LuTrash2 size={18} className="text-azul" />
                    </BotonIcono>
                )}
            </div>
            {esAutor && (
                <div className="hidden gap-2 md:flex">
                    <Boton color="dorado" onClick={alEditar}>
                        <LuPencil size={18} />
                        Editar información
                    </Boton>
                    <Boton color="azul" onClick={alEliminar}>
                        <LuTrash2 size={18} />
                        Eliminar
                    </Boton>
                </div>
            )}
        </div>
    );
}

export default BotonesImagen;
