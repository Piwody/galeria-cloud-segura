function TarjetaResumen({ icono, color, numero, texto, vino }) {
    const Icono = icono;
    return (
        <div className="tarjeta">
            <span className={vino ? "tarjeta-icono tarjeta-icono-vino" : "tarjeta-icono"}>
                <Icono size={20} color={color} />
            </span>
            <div>
                <p className="tarjeta-numero">{numero}</p>
                <p className="tarjeta-texto">{texto}</p>
            </div>
        </div>
    );
}

export default TarjetaResumen;
