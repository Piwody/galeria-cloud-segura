function BotonesRegistro({ editando, enviando }) {
    return (
        <div className="acciones">
            <a className="boton-cancelar" href="../02-galeria-principal/index.html">
                Cancelar
            </a>
            <button type="submit" className="boton-registrar" id="boton-registrar" disabled={enviando}>
                <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                {editando ? (
                    <span id="texto-boton">{enviando ? "Guardando…" : "Guardar cambios"}</span>
                ) : (
                    <span id="texto-boton">
                        {enviando ? "Registrando…" : "Registrar"}
                        {!enviando && <span className="solo-grande"> imagen</span>}
                    </span>
                )}
            </button>
        </div>
    );
}

export default BotonesRegistro;
