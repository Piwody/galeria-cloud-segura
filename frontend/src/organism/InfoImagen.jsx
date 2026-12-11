import AutorImagen from "../molecules/AutorImagen";
import CabeceraImagen from "../molecules/CabeceraImagen";
import DatosImagen from "../molecules/DatosImagen";
import DatosMovil from "../molecules/DatosMovil";

function InfoImagen({ imagen, cargando, error, alCambiar }) {
    return (
        <>
            <CabeceraImagen imagen={imagen} cargando={cargando} error={error} alCambiar={alCambiar} />
            <hr className="solo-escritorio" />
            <DatosImagen imagen={imagen} />
            <hr className="solo-escritorio" />
            {imagen && <AutorImagen imagen={imagen} />}
            <DatosMovil imagen={imagen} />
            <hr className="solo-escritorio" />
        </>
    );
}

export default InfoImagen;
