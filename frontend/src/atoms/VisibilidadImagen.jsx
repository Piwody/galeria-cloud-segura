function VisibilidadImagen({ visibilidad }) {
    return (
        <img
            class="visibilidad"
            src={visibilidad === "Privada" ? "img/candado.svg" : "img/mundo.svg"}
            alt={visibilidad}
            title={visibilidad}
            width="16"
            height="16"
        />
    );
}

export default VisibilidadImagen;
