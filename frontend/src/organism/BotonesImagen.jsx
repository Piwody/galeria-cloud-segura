import { LuDownload, LuPencil, LuShare2, LuTrash2 } from "react-icons/lu";
import BotonGuardar from "../atoms/BotonGuardar";

function BotonesImagen({ imagen, guardada, alGuardar, descargando, alDescargar }) {
    const enlaceEditar = imagen ? "../03-registro-imagen/index.html?id=" + imagen.id : "#";

    return (
        <>
            <div className="bloque solo-escritorio">
                <h2 className="bloque-titulo">Acciones disponibles</h2>
                <div className="fila-botones">
                    <a
                        href="#"
                        className="boton boton-descargar descargar"
                        style={{ pointerEvents: descargando ? "none" : "" }}
                        onClick={alDescargar}
                    >
                        <LuDownload size={18} />
                        Descargar
                    </a>
                    <a href="#compartir" className="boton boton-blanco">
                        <LuShare2 size={18} color="var(--uide-vino-oscuro)" />
                        Compartir
                    </a>
                    <BotonGuardar guardada={guardada} alGuardar={alGuardar} conTexto={true} />
                </div>
                <div className="fila-botones">
                    <a href={enlaceEditar} className="boton boton-crema editar solo-autor">
                        <LuPencil size={18} color="var(--uide-vino-oscuro)" />
                        Editar información
                    </a>
                    <a href="#eliminar" className="boton boton-vino solo-autor">
                        <LuTrash2 size={18} color="white" />
                        Eliminar
                    </a>
                </div>
            </div>

            <div className="acciones-movil solo-movil">
                <a href="#" className="boton boton-descargar descargar" onClick={alDescargar}>
                    <LuDownload size={18} />
                    Descargar
                </a>
                <a href={enlaceEditar} className="boton-icono boton-icono-grande editar solo-autor">
                    <LuPencil size={18} color="var(--uide-vino-oscuro)" title="Editar" />
                </a>
                <a href="#eliminar" className="boton-icono boton-icono-grande boton-icono-vino solo-autor">
                    <LuTrash2 size={18} color="var(--uide-azul)" title="Eliminar" />
                </a>
            </div>
        </>
    );
}

export default BotonesImagen;
