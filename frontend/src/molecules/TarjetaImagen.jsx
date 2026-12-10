import Avatar from "../atoms/Avatar";
import BotonMeGusta from "../atoms/BotonMeGusta";
import CategoriaImagen from "../atoms/CategoriaImagen";
import DescripcionImagen from "../atoms/DescripcionImagen";
import FotoImagen from "../atoms/FotoImagen";
import TituloImagen from "../atoms/TituloImagen";
import VisibilidadImagen from "../atoms/VisibilidadImagen";

function TarjetaImagen({ imagen, altura, onCambio }) {
    return (
        <a className="tarjeta" href={"../04-detalle-imagen/index.html?id=" + imagen.id}>
            <FotoImagen url={imagen.url} titulo={imagen.titulo} altura={altura} />
            <div className="tarjeta-info">
                <TituloImagen titulo={imagen.titulo} />
                {imagen.descripcion && <DescripcionImagen descripcion={imagen.descripcion} />}
                <div className="tarjeta-fila">
                    <CategoriaImagen categoria={imagen.categoria.nombre} />
                    <VisibilidadImagen visibilidad={imagen.visibilidad} />
                </div>
                <div className="tarjeta-fila">
                    <span className="autor">
                        <Avatar usuario={imagen.usuario} />
                        <span className="nombre">{imagen.usuario.nombre}</span>
                    </span>
                    <BotonMeGusta imagen={imagen} onCambio={onCambio} />
                </div>
            </div>
        </a>
    );
}

export default TarjetaImagen;
