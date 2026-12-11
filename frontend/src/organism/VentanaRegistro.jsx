import { LuLock, LuUser } from "react-icons/lu";
import CampoConIcono from "../molecules/CampoConIcono";
import ReglasContrasena from "../molecules/ReglasContrasena";
import Ventana from "../molecules/Ventana";

function VentanaRegistro({ registro, alCambiar, mensaje, registrando, alRegistrar }) {
    return (
        <Ventana id="registro" onSubmit={alRegistrar}>
            <h2>Registrar nuevo usuario</h2>
            <p>Crea tu cuenta para subir y guardar imágenes en Muralia.</p>
            <div className="fila-campos">
                <CampoConIcono
                    id="registro-nombre"
                    etiqueta="Nombre *"
                    icono={LuUser}
                    tipo="text"
                    placeholder="Ej. Gabriel"
                    maxLength="50"
                    autoComplete="given-name"
                    valor={registro.nombre}
                    alCambiar={(valor) => alCambiar("nombre", valor)}
                />
                <CampoConIcono
                    id="registro-apellido"
                    etiqueta="Apellido *"
                    icono={LuUser}
                    tipo="text"
                    placeholder="Ej. Terán"
                    maxLength="50"
                    autoComplete="family-name"
                    valor={registro.apellido}
                    alCambiar={(valor) => alCambiar("apellido", valor)}
                />
            </div>
            <CampoConIcono
                id="registro-usuario"
                etiqueta="Usuario *"
                icono={LuUser}
                tipo="text"
                placeholder="ej. gabriel.teran"
                maxLength="40"
                autoComplete="username"
                valor={registro.usuario}
                alCambiar={(valor) => alCambiar("usuario", valor)}
            />
            <CampoConIcono
                id="registro-correo"
                etiqueta="Correo *"
                icono={LuUser}
                tipo="email"
                placeholder="tu.correo@muralia.com"
                autoComplete="email"
                valor={registro.correo}
                alCambiar={(valor) => alCambiar("correo", valor)}
            />
            <CampoConIcono
                id="registro-contrasena"
                etiqueta="Contraseña *"
                icono={LuLock}
                tipo="password"
                placeholder="Crea una contraseña segura"
                autoComplete="new-password"
                ayuda="requisitos-contrasena"
                valor={registro.contrasena}
                alCambiar={(valor) => alCambiar("contrasena", valor)}
            >
                <ReglasContrasena contrasena={registro.contrasena} />
            </CampoConIcono>
            <p className="mensaje-form" id="mensaje-registro" role="alert">
                {mensaje}
            </p>
            <div className="ventana-botones">
                <a href="#" className="boton-secundario">
                    Cancelar
                </a>
                <button type="submit" className="boton-ingresar" id="boton-registrar" disabled={registrando}>
                    {registrando ? "Registrando…" : "Registrarme"}
                </button>
            </div>
        </Ventana>
    );
}

export default VentanaRegistro;
