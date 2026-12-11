import { LuGlobe, LuLock } from "react-icons/lu";

function SelectorVisibilidad({ valor, alCambiar }) {
    return (
        <div className="campo">
            <span className="etiqueta-campo" id="etiqueta-visibilidad">
                Visibilidad
            </span>
            <div className="visibilidad" role="radiogroup" aria-labelledby="etiqueta-visibilidad">
                <input
                    type="radio"
                    id="publica"
                    name="visibilidad"
                    value="Pública"
                    checked={valor === "Pública"}
                    onChange={(e) => alCambiar(e.target.value)}
                />
                <label htmlFor="publica">
                    <LuGlobe className="icono" />
                    Pública
                </label>
                <input
                    type="radio"
                    id="privada"
                    name="visibilidad"
                    value="Privada"
                    checked={valor === "Privada"}
                    onChange={(e) => alCambiar(e.target.value)}
                />
                <label htmlFor="privada">
                    <LuLock className="icono" />
                    Privada
                </label>
            </div>
        </div>
    );
}

export default SelectorVisibilidad;
