import { useState } from "react";
import Boton from "../atoms/Boton";
import Ventana from "../moleculas/Ventana";

// Muestra el enlace de la imagen en S3 para copiarlo
function VentanaCompartir({ imagen, alCerrar }) {
    const [copiado, setCopiado] = useState(false);

    function copiar() {
        // El portapapeles solo funciona en https; en http se copia a mano
        if (navigator.clipboard) {
            navigator.clipboard.writeText(imagen.url).then(() => setCopiado(true));
        }
    }

    return (
        <Ventana titulo="Compartir imagen" alCerrar={alCerrar}>
            <p className="text-gris">Copia este enlace para compartir la imagen.</p>
            <input
                type="text"
                readOnly
                value={imagen.url}
                onFocus={(e) => e.target.select()}
                className="h-11 rounded-xl border border-linea bg-papel px-3 text-[13px] text-gris"
            />
            <Boton onClick={copiar}>{copiado ? "¡Enlace copiado!" : "Copiar"}</Boton>
        </Ventana>
    );
}

export default VentanaCompartir;
