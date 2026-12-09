import Avatar from "../atoms/Avatar";
import BotonMeGusta from "../atoms/BotonMeGusta";
import CategoriaImagen from "../atoms/CategoriaImagen";
import DescripcionImagen from "../atoms/DescripcionImagen";
import FotoImagen from "../atoms/FotoImagen";
import TituloImagen from "../atoms/TituloImagen";
import VisibilidadImagen from "../atoms/VisibilidadImagen";

// Tarjeta de una imagen en la galería. Al hacer clic abre el detalle.
function TarjetaImagen({ imagen, altura, onCambio }) {
    return (
        <a class="tarjeta" href={"../04-detalle-imagen/index.html?id=" + imagen.id}>
            <FotoImagen url={imagen.url} titulo={imagen.titulo} altura={altura} />
            <div class="tarjeta-info">
                <TituloImagen titulo={imagen.titulo} />
                {imagen.descripcion && <DescripcionImagen descripcion={imagen.descripcion} />}
                <div class="tarjeta-fila">
                    <CategoriaImagen categoria={imagen.categoria.nombre} />
                    <VisibilidadImagen visibilidad={imagen.visibilidad} />
                </div>
                <div class="tarjeta-fila">
                    <span class="autor">
                        <Avatar usuario={imagen.usuario} />
                        <span class="nombre">{imagen.usuario.nombre}</span>
                    </span>
                    <BotonMeGusta imagen={imagen} onCambio={onCambio} />
                </div>
            </div>
        </a>
    );
}

export default TarjetaImagen;
