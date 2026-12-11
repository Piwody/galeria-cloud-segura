import Ventana from "../molecules/Ventana";
import SelectorRol from "../molecules/SelectorRol";
import { PATRON_CONTRASENA } from "../servicios/validaciones";

function VentanaNuevoUsuario({ nuevo, setNuevo, aviso, alCrear }) {
    return (
        <Ventana id="nuevo" onSubmit={alCrear}>
            <h2>Nuevo usuario</h2>
            <div className="campo">
                <label htmlFor="nuevo-nombre">Nombre completo *</label>
                <input
                    type="text"
                    id="nuevo-nombre"
                    name="nombre"
                    minLength="2"
                    required
                    value={nuevo.nombre}
                    onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
                />
            </div>
            <div className="campo">
                <label htmlFor="nuevo-usuario">Usuario *</label>
                <input
                    type="text"
                    id="nuevo-usuario"
                    name="usuario"
                    pattern="[^\s@]{3,40}"
                    title="De 3 a 40 caracteres: letras, números y símbolos, sin espacios ni @"
                    required
                    value={nuevo.usuario}
                    onChange={(e) => setNuevo({ ...nuevo, usuario: e.target.value })}
                />
            </div>
            <div className="campo">
                <label htmlFor="nuevo-correo">Correo *</label>
                <input
                    type="email"
                    id="nuevo-correo"
                    name="correo"
                    required
                    value={nuevo.correo}
                    onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
                />
            </div>
            <div className="campo">
                <label htmlFor="nuevo-contrasena">Contraseña *</label>
                <input
                    type="password"
                    id="nuevo-contrasena"
                    name="contrasena"
                    minLength="12"
                    pattern={PATRON_CONTRASENA}
                    title="Mínimo 12 caracteres, una mayúscula y un número"
                    placeholder="Mín. 12, una mayúscula y un número"
                    required
                    value={nuevo.contrasena}
                    onChange={(e) => setNuevo({ ...nuevo, contrasena: e.target.value })}
                />
            </div>
            <SelectorRol id="nuevo-rol" valor={nuevo.rol} alCambiar={(rol) => setNuevo({ ...nuevo, rol: rol })} />
            <p className="mensaje-error">{aviso}</p>
            <div className="ventana-botones">
                <a href="#" className="boton boton-blanco">
                    Cancelar
                </a>
                <button type="submit" className="boton boton-verde">
                    Crear
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaNuevoUsuario;
