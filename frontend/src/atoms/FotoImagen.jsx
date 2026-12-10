function FotoImagen({ url, titulo, altura }) {
    return (
        <div className={"tarjeta-imagen " + altura}>
            <img src={url} alt={titulo} />
        </div>
    );
}

export default FotoImagen;
