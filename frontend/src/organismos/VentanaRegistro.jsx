import { LuLock, LuMail, LuUser } from "react-icons/lu";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";
import Ventana from "../moleculas/Ventana";
import { REGLAS_CONTRASENA } from "../validaciones";

function VentanaRegistro({ registro, alCambiar, mensaje, registrando, alRegistrar, alCerrar }) {
    return (
        <Ventana titulo="Registrar nuevo usuario" alCerrar={alCerrar} alEnviar={alRegistrar} ancho="max-w-[480px]">
            <p className="text-gris">Crea tu cuenta para subir y guardar imágenes en Muralia.</p>
            <div className="grid gap-3 sm:grid-cols-2">
                <CampoTexto
                    id="registro-nombre"
                    etiqueta="Nombre *"
                    icono={LuUser}
                    placeholder="Ej. Gabriel"
                    maxLength="50"
                    valor={registro.nombre}
                    alCambiar={(valor) => alCambiar("nombre", valor)}
                />
                <CampoTexto
                    id="registro-apellido"
                    etiqueta="Apellido *"
                    icono={LuUser}
                    placeholder="Ej. Terán"
                    maxLength="50"
                    valor={registro.apellido}
                    alCambiar={(valor) => alCambiar("apellido", valor)}
                />
            </div>
            <CampoTexto
                id="registro-usuario"
                etiqueta="Usuario *"
                icono={LuUser}
                placeholder="ej. gabriel.teran"
                maxLength="40"
                valor={registro.usuario}
                alCambiar={(valor) => alCambiar("usuario", valor)}
            />
            <CampoTexto
                id="registro-correo"
                etiqueta="Correo *"
                icono={LuMail}
                tipo="email"
                placeholder="tu.correo@muralia.com"
                valor={registro.correo}
                alCambiar={(valor) => alCambiar("correo", valor)}
            />
            <CampoTexto
                id="registro-contrasena"
                etiqueta="Contraseña *"
                icono={LuLock}
                tipo="password"
                placeholder="Crea una contraseña segura"
                autoComplete="new-password"
                valor={registro.contrasena}
                alCambiar={(valor) => alCambiar("contrasena", valor)}
            >
                <ul className="flex flex-col gap-0.5 text-xs">
                    {REGLAS_CONTRASENA.map((regla) => (
                        <li
                            key={regla.clave}
                            className={regla.cumple(registro.contrasena) ? "text-green-700" : "text-gris"}
                        >
                            {(regla.cumple(registro.contrasena) ? "✓ " : "• ") + regla.texto}
                        </li>
                    ))}
                </ul>
            </CampoTexto>
            <p role="alert" className="text-[13px] text-red-700">
                {mensaje}
            </p>
            <div className="grid grid-cols-2 gap-3">
                <Boton color="blanco" onClick={alCerrar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit" disabled={registrando}>
                    {registrando ? "Registrando…" : "Registrarme"}
                </Boton>
            </div>
        </Ventana>
    );
}

export default VentanaRegistro;
