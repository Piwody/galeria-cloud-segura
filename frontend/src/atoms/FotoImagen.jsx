function FotoImagen({ url, titulo, altura }) {
    return (
        <div class={"tarjeta-imagen " + altura}>
            <img src={url} alt={titulo} />
        </div>
    );
}

export default FotoImagen;
