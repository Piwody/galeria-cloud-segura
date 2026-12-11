import { LuDownload, LuEye, LuPencil, LuTrash2 } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import Boton from "../atoms/Boton";
import Insignia from "../atoms/Insignia";
import Skeleton from "../atoms/Skeleton";
import BotonGuardar from "../moleculas/BotonGuardar";
import BotonMeGusta from "../moleculas/BotonMeGusta";
import { fechaCorta, hora } from "../api";

const SUBTITULO = "mb-2.5 text-[11px] font-bold tracking-[1.3px] text-gris uppercase";

function DetalleImagen({
    imagen,
    error,
    esAutor,
    descargando,
    alCambiar,
    alGuardar,
    alDescargar,
    alEditar,
    alEliminar,
}) {
    if (error) {
        return (
            <section>
                <h1 className="font-titulo text-4xl">No se pudo cargar la imagen</h1>
                <p className="mt-3 text-red-700">{error}</p>
            </section>
        );
    }

    if (!imagen) {
        return (
            <section className="flex flex-col gap-3">
                <Skeleton clase="h-6 w-40 rounded-full" />
                <Skeleton clase="h-8 w-4/5" />
                <Skeleton clase="h-2.5 w-full" />
                <Skeleton clase="h-2.5 w-3/5" />
            </section>
        );
    }

    const datos = [
        { nombre: "Categoría", valor: imagen.categoria.nombre },
        { nombre: "Fecha de registro", valor: fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro) },
        { nombre: "Formato", valor: imagen.formato },
        { nombre: "Tamaño", valor: imagen.tamano_kb + " KB" },
        { nombre: "Almacenamiento", valor: "Amazon S3" },
    ];

    return (
        <section className="flex flex-col gap-5 md:self-start md:rounded-[20px] md:border md:border-linea md:bg-white md:p-7">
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
                <div className="flex items-center gap-5 text-[13px] text-gris">
                    <BotonMeGusta imagen={imagen} alCambiar={alCambiar} conTexto />
                    <span className="flex items-center gap-1.5">
                        <LuEye size={16} />
                        {imagen.vistas + " vistas"}
                    </span>
                </div>
            </div>

            <div className="border-y border-linea py-5">
                <h2 className={SUBTITULO}>Información de la imagen</h2>
                <dl className="flex flex-col gap-2 text-[13px]">
                    {datos.map((dato) => (
                        <div key={dato.nombre} className="flex justify-between">
                            <dt className="text-gris">{dato.nombre}</dt>
                            <dd className="font-bold">{dato.valor}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="border-b border-linea pb-5">
                <h2 className={SUBTITULO}>Autor</h2>
                <div className="flex items-center gap-3">
                    <Avatar usuario={imagen.usuario} />
                    <div className="flex-1">
                        <p className="font-bold">{imagen.usuario.nombre}</p>
                        <p className="text-xs text-gris">{imagen.usuario.correo}</p>
                    </div>
                    <Insignia color="vino">{imagen.usuario.rol}</Insignia>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                <Boton color="oscuro" clase="flex-1 md:flex-none" disabled={descargando} onClick={alDescargar}>
                    <LuDownload size={18} />
                    {descargando ? "Descargando…" : "Descargar"}
                </Boton>
                <BotonGuardar guardada={imagen.guardada} alGuardar={alGuardar} conTexto />
                {esAutor && (
                    <Boton color="dorado" onClick={alEditar}>
                        <LuPencil size={18} />
                        Editar
                    </Boton>
                )}
                {esAutor && (
                    <Boton color="azul" onClick={alEliminar}>
                        <LuTrash2 size={18} />
                        Eliminar
                    </Boton>
                )}
            </div>
        </section>
    );
}

export default DetalleImagen;
