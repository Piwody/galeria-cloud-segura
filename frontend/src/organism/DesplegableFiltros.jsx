import { LuSlidersHorizontal } from "react-icons/lu";
import PanelFiltros from "./PanelFiltros";

function DesplegableFiltros({ abierto, alAlternar, alCerrar, filtros, alCambiar, alLimpiar, autores, resultados, cantidad }) {
    return (
        <div className="desplegable">
            <button type="button" className="boton boton-blanco solo-escritorio" onClick={alAlternar}>
                <LuSlidersHorizontal size={18} color="var(--uide-vino-oscuro)" />
                Filtros
                {cantidad > 0 && <span className="cuenta-filtros">{cantidad}</span>}
            </button>
            {abierto && (
                <PanelFiltros
                    filtros={filtros}
                    autores={autores}
                    resultados={resultados}
                    cantidad={cantidad}
                    onCambiar={alCambiar}
                    onLimpiar={alLimpiar}
                    onCerrar={alCerrar}
                />
            )}
        </div>
    );
}

export default DesplegableFiltros;
