import TarjetaImagen from "../moleculas/TarjetaImagen";
import TarjetaSkeleton from "../moleculas/TarjetaSkeleton";

// Tres alturas que se van turnando para que parezca un mosaico tipo Pinterest
const ALTURAS = ["h-[340px]", "h-[270px]", "h-[210px]"];

function Mosaico({ imagenes, cargando, ir, alCambiar }) {
    return (
        <section className="columns-2 gap-3.5 lg:columns-3 lg:gap-5 xl:columns-4">
            {cargando
                ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => <TarjetaSkeleton key={n} altura={ALTURAS[n % 3]} />)
                : imagenes.map((imagen, posicion) => (
                      <TarjetaImagen
                          key={imagen.id}
                          imagen={imagen}
                          altura={ALTURAS[posicion % 3]}
                          ir={ir}
                          alCambiar={alCambiar}
                      />
                  ))}
        </section>
    );
}

export default Mosaico;
