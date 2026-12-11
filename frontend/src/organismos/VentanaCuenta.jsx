import Boton from "../atoms/Boton";
import Ventana from "../moleculas/Ventana";

// Menú de la cuenta en el celular (se abre tocando el avatar)
function VentanaCuenta({ usuario, ir, alSalir, alCerrar }) {
    const esAdmin = usuario.rol === "Administrador";

    return (
        <Ventana titulo={usuario.nombre} alCerrar={alCerrar}>
            {esAdmin && <p className="text-gris">{usuario.rol}</p>}
            <Boton color="blanco" onClick={() => ir("mis-imagenes")}>
                Mis imágenes
            </Boton>
            <Boton color="blanco" onClick={() => ir("guardados")}>
                Guardados
            </Boton>
            {esAdmin && (
                <Boton color="blanco" onClick={() => ir("usuarios")}>
                    Usuarios
                </Boton>
            )}
            {esAdmin && (
                <Boton color="blanco" onClick={() => ir("seguridad")}>
                    Seguridad
                </Boton>
            )}
            <Boton color="blanco" onClick={alSalir}>
                Cerrar sesión
            </Boton>
            <Boton onClick={alCerrar}>Cerrar</Boton>
        </Ventana>
    );
}

export default VentanaCuenta;
