import Ventana from "../molecules/Ventana";
import SelectorRol from "../molecules/SelectorRol";
import { PATRON_CONTRASENA } from "../servicios/validaciones";

function VentanaEditarUsuario({ editar, setEditar, aviso, alGuardar }) {
    return (
        <Ventana id="editar" onSubmit={alGuardar}>
            <h2>Editar usuario</h2>
            <div className="campo">
                <label htmlFor="editar-nombre">Nombre completo *</label>
                <input
                    type="text"
                    id="editar-nombre"
                    name="nombre"
                    minLength="2"
                    required
                    value={editar.nombre}
                    onChange={(e) => setEditar({ ...editar, nombre: e.target.value })}
                />
            </div>
            <div className="campo">
                <label htmlFor="editar-correo">Correo *</label>
                <input
                    type="email"
                    id="editar-correo"
                    name="correo"
                    required
                    value={editar.correo}
                    onChange={(e) => setEditar({ ...editar, correo: e.target.value })}
                />
            </div>
            <div className="campo">
                <label htmlFor="editar-contrasena">Contraseña (déjala vacía para no cambiarla)</label>
                <input
                    type="password"
                    id="editar-contrasena"
                    name="contrasena"
                    minLength="12"
                    pattern={PATRON_CONTRASENA}
                    title="Mínimo 12 caracteres, una mayúscula y un número"
                    value={editar.contrasena}
                    onChange={(e) => setEditar({ ...editar, contrasena: e.target.value })}
                />
            </div>
            <SelectorRol id="editar-rol" valor={editar.rol} alCambiar={(rol) => setEditar({ ...editar, rol: rol })} />
            <div className="campo">
                <label htmlFor="editar-estado">Estado</label>
                <select
                    id="editar-estado"
                    name="estado"
                    value={editar.estado}
                    onChange={(e) => setEditar({ ...editar, estado: e.target.value })}
                >
                    <option>Activo</option>
                    <option>Inactivo</option>
                    <option>Suspendido</option>
                </select>
            </div>
            <p className="mensaje-error">{aviso}</p>
            <div className="ventana-botones">
                <a href="#" className="boton boton-blanco">
                    Cancelar
                </a>
                <button type="submit" className="boton boton-verde">
                    Guardar
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaEditarUsuario;
