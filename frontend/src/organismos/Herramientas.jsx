import { useState } from "react";
import { LuSlidersHorizontal } from "react-icons/lu";
import Boton from "../atoms/Boton";
import BotonIcono from "../atoms/BotonIcono";
import Buscador from "../moleculas/Buscador";
import MenuOrden from "./MenuOrden";
import PanelFiltros from "./PanelFiltros";
import { FILTROS_VACIOS, cantidadDeFiltros } from "../filtros";

// Buscador, botón de filtros y menú de orden de la galería
function Herramientas({ busqueda, setBusqueda, filtros, setFiltros, orden, setOrden, imagenes, resultados }) {
    const [panel, setPanel] = useState(null); // "filtros", "orden" o null
    const cantidad = cantidadDeFiltros(filtros);

    // El mismo botón abre y cierra el panel
    function abrir(nombre) {
        setPanel(panel === nombre ? null : nombre);
    }

    function elegirOrden(clave) {
        setOrden(clave);
        setPanel(null);
    }

    return (
        <section className="flex gap-2.5 md:gap-3">
            <Buscador
                valor={busqueda}
                alCambiar={setBusqueda}
                placeholder="Buscar por título, descripción, autor o categoría…"
            />
            <div className="relative">
                <Boton color="blanco" clase="hidden md:flex" onClick={() => abrir("filtros")}>
                    <LuSlidersHorizontal size={18} />
                    Filtros
                    {cantidad > 0 && (
                        <span className="rounded-full bg-vino-oscuro px-1.5 text-[10px] text-dorado-claro">
                            {cantidad}
                        </span>
                    )}
                </Boton>
                <BotonIcono titulo="Filtros" clase="md:hidden" onClick={() => abrir("filtros")}>
                    <LuSlidersHorizontal size={18} />
                </BotonIcono>
                {panel === "filtros" && (
                    <PanelFiltros
                        filtros={filtros}
                        alCambiar={(clave, valor) => setFiltros({ ...filtros, [clave]: valor })}
                        alLimpiar={() => setFiltros(FILTROS_VACIOS)}
                        alCerrar={() => setPanel(null)}
                        imagenes={imagenes}
                        resultados={resultados}
                        cantidad={cantidad}
                    />
                )}
            </div>
            <MenuOrden
                abierto={panel === "orden"}
                alAbrir={() => abrir("orden")}
                orden={orden}
                alElegir={elegirOrden}
            />
        </section>
    );
}

export default Herramientas;
