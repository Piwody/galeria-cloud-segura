import { useEffect, useState } from "react";
import TarjetaImagen from "../molecules/TarjetaImagen.jsx";

const ALTURAS = ["alta", "media", "baja"];

// Columnas según el ancho de pantalla (igual que los cortes del CSS)
function numeroDeColumnas() {
    if (window.matchMedia("(max-width: 768px)").matches) return 2;
    if (window.matchMedia("(max-width: 1100px)").matches) return 3;
    return 4;
}

// Mosaico tipo Pinterest: reparte las tarjetas de izquierda a derecha.
// La 1.ª imagen va a la columna 1, la 2.ª a la 2… y vuelve a empezar.
function Mosaico({ imagenes, onCambio }) {
    const [columnas, setColumnas] = useState(numeroDeColumnas());

    useEffect(() => {
        function alCambiarTamano() {
            setColumnas(numeroDeColumnas());
        }
        window.addEventListener("resize", alCambiarTamano);
        return () => window.removeEventListener("resize", alCambiarTamano);
    }, []);

    const grupos = [];
    for (let c = 0; c < columnas; c++) {
        grupos.push([]);
    }
    imagenes.forEach((imagen, posicion) => {
        const columna = posicion % columnas;
        const fila = Math.floor(posicion / columnas);
        grupos[columna].push({
            imagen: imagen,
            altura: ALTURAS[(fila + columna) % ALTURAS.length],
        });
    });

    return (
        <section class="galeria" id="galeria">
            {grupos.map((grupo, numero) => (
                <div class="galeria-columna" key={numero}>
                    {grupo.map((item) => (
                        <TarjetaImagen
                            key={item.imagen.id}
                            imagen={item.imagen}
                            altura={item.altura}
                            onCambio={onCambio}
                        />
                    ))}
                </div>
            ))}
        </section>
    );
}

export default Mosaico;
