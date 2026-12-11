import { useState } from "react";
import { LuMail, LuUser } from "react-icons/lu";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";
import Ventana from "../moleculas/Ventana";

// "Recuperar contraseña" y "Solicitar acceso": por ahora solo muestran el formulario
function VentanaAviso({ tipo, alCerrar }) {
    const recuperar = tipo === "recuperar";
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");

    return (
        <Ventana
            titulo={recuperar ? "Recuperar contraseña" : "Solicitar acceso"}
            alCerrar={alCerrar}
            alEnviar={alCerrar}
        >
            <p className="text-gris">
                {recuperar
                    ? "Escribe tu correo y te enviaremos un enlace para crear una contraseña nueva."
                    : "El administrador revisará tu solicitud y te dará un rol."}
            </p>
            {!recuperar && (
                <CampoTexto
                    id="nombre-solicitud"
                    etiqueta="Nombre completo"
                    icono={LuUser}
                    placeholder="Tu nombre"
                    valor={nombre}
                    alCambiar={setNombre}
                />
            )}
            <CampoTexto
                id="correo-aviso"
                etiqueta="Correo"
                icono={LuMail}
                tipo="email"
                placeholder="tu.correo@muralia.com"
                valor={correo}
                alCambiar={setCorreo}
            />
            <div className="grid grid-cols-2 gap-3">
                <Boton color="blanco" onClick={alCerrar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit">{recuperar ? "Enviar enlace" : "Enviar solicitud"}</Boton>
            </div>
        </Ventana>
    );
}

export default VentanaAviso;
