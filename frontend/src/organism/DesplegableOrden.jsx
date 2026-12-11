import { LuChevronDown } from "react-icons/lu";
import { ORDENES } from "../servicios/filtros";

function DesplegableOrden({ abierto, alAlternar, orden, alElegir }) {
    const textoOrden = ORDENES.find((opcion) => opcion.clave === orden).texto;

    return (
        <div className="desplegable">
            <button type="button" className="boton boton-blanco solo-escritorio" onClick={alAlternar}>
                <LuChevronDown size={18} color="var(--uide-vino-oscuro)" />
                {textoOrden}
            </button>
            {abierto && (
                <div className="panel-desplegable panel-orden">
                    {ORDENES.map((opcion) => (
                        <button
                            key={opcion.clave}
                            type="button"
                            className={opcion.clave === orden ? "opcion-orden activa" : "opcion-orden"}
                            onClick={() => alElegir(opcion.clave)}
                        >
                            {opcion.texto}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default DesplegableOrden;
