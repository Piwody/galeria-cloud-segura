import Boton from "../atoms/Boton";
import Ventana from "./Ventana";

// Pregunta "¿Seguro?" antes de eliminar o suspender
function VentanaConfirmar({ titulo, texto, error, textoBoton, alConfirmar, alCerrar }) {
    return (
        <Ventana titulo={titulo} alCerrar={alCerrar} alEnviar={alConfirmar}>
            <p className="text-gris">{texto}</p>
            {error && <p className="text-[13px] text-red-700">{error}</p>}
            <div className="grid grid-cols-2 gap-3">
                <Boton color="blanco" onClick={alCerrar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit" color="azul">
                    {textoBoton}
                </Boton>
            </div>
        </Ventana>
    );
}

export default VentanaConfirmar;
