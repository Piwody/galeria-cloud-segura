import { useEffect, useState } from "react";
import TarjetaImagen from "../moleculas/TarjetaImagen";
import TarjetaSkeleton from "../moleculas/TarjetaSkeleton";

const ALTURAS = ["h-[340px]", "h-[270px]", "h-[210px]"];
const PIXELES = [340, 270, 210];
const TEXTO_TARJETA = 130;

function columnasSegunAncho() {
    if (window.innerWidth >= 1280) return 4;
    if (window.innerWidth >= 1024) return 3;
    return 2;
}

function repartir(elementos, cantidad) {
    const columnas = [];
    const alturas = [];
    for (let i = 0; i < cantidad; i++) {
        columnas.push([]);
        alturas.push(0);
    }
    elementos.forEach((elemento, posicion) => {
        const menor = alturas.indexOf(Math.min(...alturas));
        columnas[menor].push({ elemento, posicion });
        alturas[menor] += PIXELES[posicion % 3] + TEXTO_TARJETA;
    });
    return columnas;
}

function Mosaico({ imagenes, cargando, ir, alCambiar }) {
    const [cantidad, setCantidad] = useState(columnasSegunAncho());

    useEffect(() => {
        const alCambiarTamano = () => setCantidad(columnasSegunAncho());
        window.addEventListener("resize", alCambiarTamano);
        return () => window.removeEventListener("resize", alCambiarTamano);
    }, []);

    const elementos = cargando ? [1, 2, 3, 4, 5, 6, 7, 8] : imagenes;
    const columnas = repartir(elementos, cantidad);

    return (
        <section className="flex items-start gap-3.5 lg:gap-5">
            {columnas.map((columna, numero) => (
                <div key={numero} className="flex min-w-0 flex-1 flex-col">
                    {columna.map(({ elemento, posicion }) =>
                        cargando ? (
                            <TarjetaSkeleton key={elemento} altura={ALTURAS[posicion % 3]} />
                        ) : (
                            <TarjetaImagen
                                key={elemento.id}
                                imagen={elemento}
                                altura={ALTURAS[posicion % 3]}
                                ir={ir}
                                alCambiar={alCambiar}
                            />
                        ),
                    )}
                </div>
            ))}
        </section>
    );
}

export default Mosaico;
