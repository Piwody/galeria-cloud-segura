import Avatar from "../atoms/Avatar.jsx";
import BotonMeGusta from "../atoms/BotonMeGusta.jsx";

// Tarjeta de una imagen en la galería: foto, título, descripción, categoría,
// visibilidad, autor y me gusta. Al hacer clic abre el detalle.
function TarjetaImagen({ imagen, altura, onCambio }) {
    return (
        <a class="tarjeta" href={"../04-detalle-imagen/index.html?id=" + imagen.id}>
            <div class={"tarjeta-imagen " + altura}>
                <img src={imagen.url} alt={imagen.titulo} />
            </div>
            <div class="tarjeta-info">
                <h2 class="tarjeta-titulo">{imagen.titulo}</h2>
                {imagen.descripcion && <p class="tarjeta-descripcion">{imagen.descripcion}</p>}
                <div class="tarjeta-fila">
                    <span class="insignia insignia-crema">
                        <img src="img/punto-oscuro.svg" alt="" width="6" height="6" />
                        <span class="categoria">{imagen.categoria.nombre}</span>
                    </span>
                    <img
                        class="visibilidad"
                        src={imagen.visibilidad === "Privada" ? "img/candado.svg" : "img/mundo.svg"}
                        alt={imagen.visibilidad}
                        title={imagen.visibilidad}
                        width="16"
                        height="16"
                    />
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
