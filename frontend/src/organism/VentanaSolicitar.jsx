import { LuUser } from "react-icons/lu";
import Ventana from "../molecules/Ventana";

function VentanaSolicitar() {
    return (
        <Ventana id="solicitar">
            <h2>Solicitar acceso</h2>
            <p>El administrador revisará tu solicitud y te dará un rol.</p>
            <div className="campo">
                <label htmlFor="nombre-solicitud">Nombre completo</label>
                <div className="entrada">
                    <LuUser size={18} color="var(--uide-gris)" />
                    <input type="text" id="nombre-solicitud" placeholder="Tu nombre" />
                </div>
            </div>
            <div className="campo">
                <label htmlFor="correo-solicitud">Correo</label>
                <div className="entrada">
                    <LuUser size={18} color="var(--uide-gris)" />
                    <input type="email" id="correo-solicitud" placeholder="tu.correo@muralia.com" />
                </div>
            </div>
            <div className="ventana-botones">
                <a href="#" className="boton-secundario">
                    Cancelar
                </a>
                <a href="#" className="boton-ingresar">
                    Enviar solicitud
                </a>
            </div>
        </Ventana>
    );
}

export default VentanaSolicitar;
