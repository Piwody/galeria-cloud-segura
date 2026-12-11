import Boton from "../atoms/Boton";
import Ventana from "../moleculas/Ventana";

function VentanaOpciones({ elegido, alAbrir, alCerrar }) {
    return (
        <Ventana titulo={elegido.nombre} alCerrar={alCerrar}>
            <Boton color="blanco" onClick={() => alAbrir("editar", elegido)}>
                Editar
            </Boton>
            <Boton color="blanco" onClick={() => alAbrir("estado", elegido)}>
                {elegido.estado === "Suspendido" ? "Reactivar" : "Suspender"}
            </Boton>
            <Boton color="azul" onClick={() => alAbrir("eliminar", elegido)}>
                Eliminar
            </Boton>
            <Boton color="blanco" onClick={alCerrar}>
                Cerrar
            </Boton>
        </Ventana>
    );
}

export default VentanaOpciones;
