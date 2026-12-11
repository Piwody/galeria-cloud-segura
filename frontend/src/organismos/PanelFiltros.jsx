import { useState } from "react";
import { LuSlidersHorizontal } from "react-icons/lu";
import Boton from "../atoms/Boton";
import Chip from "../moleculas/Chip";

const VISIBILIDADES = [
    { valor: "Todas", texto: "Todas" },
    { valor: "Pública", texto: "Públicas" },
    { valor: "Privada", texto: "Privadas" },
];

const FORMATOS = ["Todos", "JPG", "PNG", "WEBP", "SVG"];

const TITULO = "mb-2 text-[11px] font-bold tracking-wider text-gris uppercase";

function PanelFiltros({ filtros, setFiltros, alLimpiar, cantidad, imagenes, resultados }) {
    const [abierto, setAbierto] = useState(false);

    function cambiar(clave, valor) {
        setFiltros({ ...filtros, [clave]: valor });
    }

    const autores = [];
    imagenes.forEach((imagen) => {
        if (!autores.some((autor) => autor.id === imagen.usuario.id)) {
            autores.push(imagen.usuario);
        }
    });

    return (
        <div className="relative">
            <Boton color="blanco" onClick={() => setAbierto(!abierto)}>
                <LuSlidersHorizontal size={18} />
                <span className="hidden md:inline">Filtros</span>
                {cantidad > 0 && (
                    <span className="rounded-full bg-vino-oscuro px-1.5 text-[10px] text-dorado-claro">{cantidad}</span>
                )}
            </Boton>

            {abierto && (
                <div className="fixed right-4 bottom-24 left-4 z-20 flex max-h-[70vh] flex-col gap-4 overflow-y-auto rounded-2xl border border-linea bg-white p-[18px] shadow-xl md:absolute md:top-[calc(100%+8px)] md:right-0 md:bottom-auto md:left-auto md:w-80">
                    <div>
                        <p className={TITULO}>Visibilidad</p>
                        <div className="flex flex-wrap gap-1.5">
                            {VISIBILIDADES.map((opcion) => (
                                <Chip
                                    key={opcion.valor}
                                    activo={filtros.visibilidad === opcion.valor}
                                    onClick={() => cambiar("visibilidad", opcion.valor)}
                                >
                                    {opcion.texto}
                                </Chip>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className={TITULO}>Formato</p>
                        <div className="flex flex-wrap gap-1.5">
                            {FORMATOS.map((formato) => (
                                <Chip
                                    key={formato}
                                    activo={filtros.formato === formato}
                                    onClick={() => cambiar("formato", formato)}
                                >
                                    {formato}
                                </Chip>
                            ))}
                        </div>
                    </div>
                    <div>
                        <p className={TITULO}>Autor</p>
                        <select
                            value={filtros.autor}
                            onChange={(e) => cambiar("autor", e.target.value)}
                            className="h-[38px] w-full rounded-[10px] border border-linea bg-papel px-2.5 text-[13px] text-vino-oscuro"
                        >
                            <option value="">Todos los autores</option>
                            {autores.map((autor) => (
                                <option key={autor.id} value={String(autor.id)}>
                                    {autor.nombre}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5 text-[13px]">
                        <p className={TITULO}>Mostrar solo</p>
                        <label className="flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filtros.meGusta}
                                onChange={(e) => cambiar("meGusta", e.target.checked)}
                                className="accent-vino"
                            />
                            Las que me gustan
                        </label>
                        <label className="flex cursor-pointer items-center gap-2">
                            <input
                                type="checkbox"
                                checked={filtros.guardadas}
                                onChange={(e) => cambiar("guardadas", e.target.checked)}
                                className="accent-vino"
                            />
                            Las que guardé
                        </label>
                    </div>
                    <div className="flex items-center justify-between gap-2.5 border-t border-linea pt-3.5">
                        <button
                            type="button"
                            onClick={alLimpiar}
                            className={
                                "cursor-pointer text-[13px] font-bold text-azul " + (cantidad === 0 ? "invisible" : "")
                            }
                        >
                            Limpiar filtros
                        </button>
                        <Boton onClick={() => setAbierto(false)}>
                            {"Ver " + resultados + (resultados === 1 ? " imagen" : " imágenes")}
                        </Boton>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PanelFiltros;
