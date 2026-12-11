import { LuUpload } from "react-icons/lu";
import ArchivoElegido from "../molecules/ArchivoElegido";

function ZonaSubida({ editando, hayArchivo, vista, estado, enviando, alElegir, alQuitar }) {
    return (
        <section className="paso paso-archivo">
            <h2>1. Selecciona tu imagen</h2>
            <input
                type="file"
                id="archivo"
                name="archivo"
                className="oculto"
                accept="image/jpeg,image/png,image/webp"
                disabled={editando}
                onChange={alElegir}
            />
            {!editando && (
                <label htmlFor="archivo" className="zona-carga">
                    <span className="icono-carga">
                        <LuUpload className="icono" color="var(--uide-dorado-claro)" />
                    </span>
                    <span className="carga-titulo">
                        <span className="solo-movil">Toca para elegir una imagen</span>
                        <span className="solo-grande">Arrastra y suelta tu imagen aquí</span>
                    </span>
                    <span className="carga-o solo-grande">o</span>
                    <span className="boton-archivo solo-grande">
                        <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
                            <path d="M14 3v5h5" />
                        </svg>
                        Seleccionar archivo
                    </span>
                    <span className="carga-formatos">
                        <span className="solo-movil">Galería o cámara · JPG, PNG · máx. 10 MB</span>
                        <span className="solo-grande">Formatos permitidos: JPG, PNG, WEBP · Tamaño máximo 10 MB</span>
                    </span>
                </label>
            )}
            {hayArchivo && (
                <ArchivoElegido
                    vista={vista}
                    estado={estado}
                    editando={editando}
                    enviando={enviando}
                    alQuitar={alQuitar}
                />
            )}
        </section>
    );
}

export default ZonaSubida;
