import { LuDownload, LuPlus } from "react-icons/lu";
import Boton from "../atoms/Boton";

function EncabezadoUsuarios({ usuarios, alNuevo }) {
    // Arma un archivo CSV con la lista de usuarios y lo descarga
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
        <header className="flex items-center justify-between gap-4 md:items-end">
            <div>
                <p className="mb-1 text-[11px] font-bold tracking-[1.3px] text-vino uppercase md:hidden">
                    Administración
                </p>
                <h1 className="font-titulo text-3xl leading-tight md:text-4xl">
                    <span className="md:hidden">Usuarios</span>
                    <span className="hidden md:inline">Gestión de usuarios</span>
                </h1>
                <p className="mt-1 hidden text-gris md:block">
                    Administra cuentas, roles y estados de acceso a la plataforma.
                </p>
            </div>
            <div className="flex gap-3">
                <Boton color="blanco" clase="hidden md:flex" onClick={exportar}>
                    <LuDownload size={18} />
                    Exportar
                </Boton>
                <Boton onClick={alNuevo}>
                    <LuPlus size={18} />
                    <span>
                        Nuevo<span className="hidden md:inline"> usuario</span>
                    </span>
                </Boton>
            </div>
        </header>
    );
}

export default EncabezadoUsuarios;
