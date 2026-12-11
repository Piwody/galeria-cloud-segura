import { fechaCorta, hora } from "../servicios/api";

function DatosImagen({ imagen }) {
    return (
        <div className="bloque solo-escritorio">
            <h2 className="bloque-titulo">Información de la imagen</h2>
            <dl className="datos">
                <div className="dato">
                    <dt>Categoría</dt>
                    <dd id="dato-categoria">{imagen ? imagen.categoria.nombre : "…"}</dd>
                </div>
                <div className="dato">
                    <dt>Fecha de registro</dt>
                    <dd id="dato-fecha">
                        {imagen ? fechaCorta(imagen.fecha_registro) + " · " + hora(imagen.fecha_registro) : "…"}
                    </dd>
                </div>
                <div className="dato">
                    <dt>Formato</dt>
                    <dd id="dato-formato">{imagen ? imagen.formato : "…"}</dd>
                </div>
                <div className="dato">
                    <dt>Tamaño</dt>
                    <dd id="dato-tamano">{imagen ? imagen.tamano_kb + " KB" : "…"}</dd>
                </div>
                <div className="dato">
                    <dt>Almacenamiento</dt>
                    <dd>Amazon S3</dd>
                </div>
            </dl>
        </div>
    );
}

export default DatosImagen;
