import Ventana from "../molecules/Ventana.jsx";
import { esAdministrador, usuarioActual } from "../servicios/api.js";

// Menú de la cuenta en el celular (se abre desde el avatar del encabezado)
function VentanaCuenta() {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <Ventana id="cuenta">
            <h2>{usuario.nombre}</h2>
            {esAdmin && <p>{usuario.rol}</p>}
            <a href="../06-mis-imagenes/index.html" class="boton boton-blanco">
                Mis imágenes
            </a>
            <a href="../09-guardados/index.html" class="boton boton-blanco">
                Guardados
            </a>
            {esAdmin && (
                <a href="../05-gestion-usuarios/index.html" class="boton boton-blanco">
                    Usuarios
                </a>
            )}
            {esAdmin && (
                <a href="../08-seguridad/index.html" class="boton boton-blanco">
                    Seguridad
                </a>
            )}
            <a href="../01-inicio-sesion/index.html" class="boton boton-blanco">
                Cerrar sesión
            </a>
            <a href="#" class="boton boton-verde">
                Cerrar
            </a>
        </Ventana>
    );
}

export default VentanaCuenta;
