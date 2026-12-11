function DatosMovil({ imagen }) {
    return (
        <div className="datos-movil solo-movil">
            <div className="dato-movil">
                <p>Formato</p>
                <p className="dato-movil-valor" id="movil-formato">
                    {imagen ? imagen.formato : ""}
                </p>
            </div>
            <div className="dato-movil">
                <p>Tamaño</p>
                <p className="dato-movil-valor" id="movil-tamano">
                    {imagen ? imagen.tamano_kb + " KB" : ""}
                </p>
            </div>
            <div className="dato-movil">
                <p>Visibilidad</p>
                <p className="dato-movil-valor" id="movil-visibilidad">
                    {imagen ? imagen.visibilidad : ""}
                </p>
            </div>
        </div>
    );
}

export default DatosMovil;
