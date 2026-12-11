import { LuX } from "react-icons/lu";

function ArchivoElegido({ vista, estado, editando, enviando, alQuitar }) {
    return (
        <div className="archivo" id="archivo-elegido">
            <div className="archivo-imagen">
                {vista.url && <img id="archivo-vista" src={vista.url} alt="" />}
            </div>
            <div className="archivo-datos">
                <p className="archivo-fila">
                    <strong id="archivo-nombre">{vista.nombre}</strong>
                    <span id="archivo-tamano">{vista.tamano}</span>
                </p>
                <div className="progreso">
                    <span id="archivo-progreso" style={{ width: estado.avance }}></span>
                </div>
                <p className="archivo-estado" id="archivo-estado">
                    {estado.texto}
                </p>
            </div>
            {!editando && (
                <button
                    type="button"
                    className="archivo-cerrar"
                    id="quitar-archivo"
                    disabled={enviando}
                    onClick={alQuitar}
                >
                    <LuX size={18} color="var(--uide-gris)" title="Quitar archivo" />
                </button>
            )}
        </div>
    );
}

export default ArchivoElegido;
