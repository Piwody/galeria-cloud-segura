import { LuUser } from "react-icons/lu";
import Ventana from "../molecules/Ventana";

function VentanaRecuperar() {
    return (
        <Ventana id="recuperar">
            <h2>Recuperar contraseña</h2>
            <p>Escribe tu correo y te enviaremos un enlace para crear una contraseña nueva.</p>
            <div className="campo">
                <label htmlFor="correo-recuperar">Correo</label>
                <div className="entrada">
                    <LuUser size={18} color="var(--uide-gris)" />
                    <input type="email" id="correo-recuperar" placeholder="tu.correo@muralia.com" />
                </div>
            </div>
            <div className="ventana-botones">
                <a href="#" className="boton-secundario">
                    Cancelar
                </a>
                <a href="#" className="boton-ingresar">
                    Enviar enlace
                </a>
            </div>
        </Ventana>
    );
}

export default VentanaRecuperar;
