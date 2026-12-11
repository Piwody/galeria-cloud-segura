import { LuDownload, LuPlus } from "react-icons/lu";

function EncabezadoUsuarios({ usuarios }) {
    function exportar() {
        let csv = "Nombre,Correo,Rol,Estado,Imágenes\n";
        usuarios.forEach((u) => {
            csv = csv + u.nombre + "," + u.correo + "," + u.rol + "," + u.estado + "," + u.total_imagenes + "\n";
        });
        const enlace = document.createElement("a");
        enlace.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
        enlace.download = "usuarios.csv";
        enlace.click();
    }

    return (
        <header className="encabezado">
            <div>
                <p className="sobretitulo solo-movil">Administración</p>
                <h1 className="titulo">
                    <span className="solo-escritorio">Gestión de usuarios</span>
                    <span className="solo-movil">Usuarios</span>
                </h1>
                <p className="descripcion solo-escritorio">
                    Administra cuentas, roles y estados de acceso a la plataforma.
                </p>
            </div>
            <div className="encabezado-botones">
                <button type="button" className="boton boton-blanco solo-escritorio" id="exportar" onClick={exportar}>
                    <LuDownload size={18} color="var(--uide-vino-oscuro)" />
                    Exportar
                </button>
                <a href="#nuevo" className="boton boton-verde">
                    <LuPlus size={18} color="white" />
                    <span>
                        Nuevo<span className="solo-escritorio"> usuario</span>
                    </span>
                </a>
            </div>
        </header>
    );
}

export default EncabezadoUsuarios;
