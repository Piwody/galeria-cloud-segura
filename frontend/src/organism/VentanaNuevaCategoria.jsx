import Ventana from "../molecules/Ventana";

function VentanaNuevaCategoria({ nuevaCategoria, setNuevaCategoria, aviso, alGuardar }) {
    return (
        <Ventana id="nueva-categoria" onSubmit={alGuardar}>
            <h2>Nueva categoría</h2>
            <div className="campo">
                <label htmlFor="nombre-categoria">Nombre *</label>
                <div className="entrada">
                    <input
                        type="text"
                        id="nombre-categoria"
                        name="nombre"
                        maxLength="60"
                        value={nuevaCategoria.nombre}
                        onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, nombre: e.target.value })}
                    />
                </div>
            </div>
            <div className="campo">
                <label htmlFor="descripcion-categoria">Descripción</label>
                <div className="entrada">
                    <input
                        type="text"
                        id="descripcion-categoria"
                        name="descripcion"
                        value={nuevaCategoria.descripcion}
                        onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, descripcion: e.target.value })}
                    />
                </div>
            </div>
            <p className="mensaje-form" id="mensaje-categoria">
                {aviso}
            </p>
            <div className="ventana-botones">
                <a href="#" className="boton-cancelar">
                    Cancelar
                </a>
                <button type="submit" className="boton-registrar">
                    Guardar
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaNuevaCategoria;
