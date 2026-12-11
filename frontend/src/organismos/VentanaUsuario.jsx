import { useState } from "react";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";
import Ventana from "../moleculas/Ventana";
import { PATRON_CONTRASENA } from "../validaciones";

const SELECT = "h-12 w-full rounded-xl border border-linea bg-white px-3.5";

// Crear un usuario (elegido = null) o editar uno que ya existe.
// El navegador revisa los campos required y pattern antes de enviar.
function VentanaUsuario({ elegido, aviso, alGuardar, alCerrar }) {
    const editando = elegido !== null;
    const [datos, setDatos] = useState(
        editando
            ? {
                  nombre: elegido.nombre,
                  correo: elegido.correo,
                  contrasena: "",
                  rol: elegido.rol,
                  estado: elegido.estado,
              }
            : { nombre: "", usuario: "", correo: "", contrasena: "", rol: "Usuario" },
    );

    function cambiar(campo, valor) {
        setDatos({ ...datos, [campo]: valor });
    }

    return (
        <Ventana
            titulo={editando ? "Editar usuario" : "Nuevo usuario"}
            alCerrar={alCerrar}
            alEnviar={() => alGuardar(datos)}
        >
            <CampoTexto
                id="nombre"
                etiqueta="Nombre completo *"
                minLength="2"
                required
                valor={datos.nombre}
                alCambiar={(valor) => cambiar("nombre", valor)}
            />
            {!editando && (
                <CampoTexto
                    id="usuario"
                    etiqueta="Usuario *"
                    pattern="[^\s@]{3,40}"
                    title="De 3 a 40 caracteres, sin espacios ni @"
                    required
                    valor={datos.usuario}
                    alCambiar={(valor) => cambiar("usuario", valor)}
                />
            )}
            <CampoTexto
                id="correo"
                etiqueta="Correo *"
                tipo="email"
                required
                valor={datos.correo}
                alCambiar={(valor) => cambiar("correo", valor)}
            />
            <CampoTexto
                id="contrasena"
                etiqueta={editando ? "Contraseña (déjala vacía para no cambiarla)" : "Contraseña *"}
                tipo="password"
                placeholder="Mín. 12, una mayúscula y un número"
                pattern={PATRON_CONTRASENA}
                title="Mínimo 12 caracteres, una mayúscula y un número"
                required={!editando}
                valor={datos.contrasena}
                alCambiar={(valor) => cambiar("contrasena", valor)}
            />
            <label className="flex flex-col gap-1.5 text-[13px] font-bold">
                Rol
                <select value={datos.rol} onChange={(e) => cambiar("rol", e.target.value)} className={SELECT}>
                    <option>Usuario</option>
                    <option>Editor</option>
                    <option>Administrador</option>
                </select>
            </label>
            {editando && (
                <label className="flex flex-col gap-1.5 text-[13px] font-bold">
                    Estado
                    <select value={datos.estado} onChange={(e) => cambiar("estado", e.target.value)} className={SELECT}>
                        <option>Activo</option>
                        <option>Inactivo</option>
                        <option>Suspendido</option>
                    </select>
                </label>
            )}
            <p className="text-[13px] text-red-700">{aviso}</p>
            <div className="grid grid-cols-2 gap-3">
                <Boton color="blanco" onClick={alCerrar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit">{editando ? "Guardar" : "Crear"}</Boton>
            </div>
        </Ventana>
    );
}

export default VentanaUsuario;
