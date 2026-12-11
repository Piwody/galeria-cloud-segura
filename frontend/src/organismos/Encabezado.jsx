import { useState } from "react";
import { LuUpload } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import Boton from "../atoms/Boton";
import Titulo from "../atoms/Titulo";
import Ventana from "../moleculas/Ventana";

function Encabezado({ sobretitulo, titulo, usuario, ir, alSalir }) {
    const [cuenta, setCuenta] = useState(false);
    const esAdmin = usuario.rol === "Administrador";

    return (
        <header className="flex items-end justify-between gap-4">
            <Titulo sobretitulo={sobretitulo} texto={titulo} />
            <Boton clase="hidden md:flex" onClick={() => ir("registro")}>
                <LuUpload size={18} />
                Subir imagen
            </Boton>
            <button
                type="button"
                title="Mi cuenta"
                onClick={() => setCuenta(true)}
                className="cursor-pointer md:hidden"
            >
                <Avatar usuario={usuario} />
            </button>

            {cuenta && (
                <Ventana titulo={usuario.nombre} alCerrar={() => setCuenta(false)}>
                    <Boton color="blanco" onClick={() => ir("mis-imagenes")}>
                        Mis imágenes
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
                    <Boton color="azul" onClick={alSalir}>
                        Cerrar sesión
                    </Boton>
                </Ventana>
            )}
        </header>
    );
}

export default Encabezado;
