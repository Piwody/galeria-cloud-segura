import Ventana from "../molecules/Ventana";
import { esAdministrador, usuarioActual } from "../servicios/api";

function VentanaCuenta() {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <Ventana id="cuenta">
            <h2>{usuario.nombre}</h2>
            {esAdmin && <p>{usuario.rol}</p>}
            <a href="../06-mis-imagenes/index.html" className="boton boton-blanco">
                Mis imágenes
            </a>
            <a href="../09-guardados/index.html" className="boton boton-blanco">
                Guardados
            </a>
            {esAdmin && (
                <a href="../05-gestion-usuarios/index.html" className="boton boton-blanco">
                    Usuarios
                </a>
            )}
            {esAdmin && (
                <a href="../08-seguridad/index.html" className="boton boton-blanco">
                    Seguridad
                </a>
            )}
            <a href="../01-inicio-sesion/index.html" className="boton boton-blanco">
                Cerrar sesión
            </a>
            <a href="#" className="boton boton-verde">
                Cerrar
            </a>
        </Ventana>
    );
}

export default VentanaCuenta;
