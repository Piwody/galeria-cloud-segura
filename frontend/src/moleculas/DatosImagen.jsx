import { fechaCorta, hora } from "../api";

const TITULO = "mb-2.5 text-[11px] font-bold tracking-[1.3px] text-gris uppercase";

// Tabla de datos en la computadora y tres tarjetitas en el celular
function DatosImagen({ imagen }) {
    const datos = [
        { nombre: "Categoría", valor: imagen.categoria.nombre },
        { nombre: "Fecha de registro", valor: fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro) },
        { nombre: "Formato", valor: imagen.formato },
        { nombre: "Tamaño", valor: imagen.tamano_kb + " KB" },
        { nombre: "Almacenamiento", valor: "Amazon S3" },
    ];
    const movil = [datos[2], datos[3], { nombre: "Visibilidad", valor: imagen.visibilidad }];

    return (
        <>
            <div className="hidden border-y border-linea py-5 md:block">
                <h2 className={TITULO}>Información de la imagen</h2>
                <dl className="flex flex-col gap-2 text-[13px]">
                    {datos.map((dato) => (
                        <div key={dato.nombre} className="flex justify-between">
                            <dt className="text-gris">{dato.nombre}</dt>
                            <dd className="font-bold">{dato.valor}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="grid grid-cols-3 gap-2 md:hidden">
                {movil.map((dato) => (
                    <div key={dato.nombre} className="rounded-xl border border-linea bg-white p-3 text-[13px]">
                        <p className="text-gris">{dato.nombre}</p>
                        <p className="font-bold text-vino-oscuro">{dato.valor}</p>
                    </div>
                ))}
            </div>
        </>
    );
}

export default DatosImagen;
