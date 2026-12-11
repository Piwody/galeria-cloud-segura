import { useEffect, useState } from "react";
import { LuUpload } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import Boton from "../atoms/Boton";
import LogoFlor from "../atoms/LogoFlor";
import Titulo from "../atoms/Titulo";
import Campana from "../moleculas/Campana";
import VentanaCuenta from "./VentanaCuenta";
import VentanaNotificaciones from "./VentanaNotificaciones";
import { pedir } from "../api";

// Encabezado de la galería y de las colecciones: título, campana de notificaciones y botón para subir
function Encabezado({ sobretitulo, titulo, tituloMovil, usuario, ir, alSalir }) {
    const [nuevas, setNuevas] = useState([]);
    const [ventana, setVentana] = useState(null);
    const clave = "muralia_notificaciones_" + usuario.id;

    // Notificaciones: imágenes de otros usuarios subidas después de la última vez que se limpiaron
    useEffect(() => {
        const marca = localStorage.getItem(clave) || "";
        pedir("/imagenes")
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) return;
                const lista = data.filter(
                    (imagen) => imagen.usuario.id !== usuario.id && imagen.fecha_registro > marca,
                );
                lista.sort((a, b) => b.fecha_registro.localeCompare(a.fecha_registro));
                setNuevas(lista);
            })
            .catch(() => {});
    }, []);

    function limpiar() {
        localStorage.setItem(clave, nuevas[0].fecha_registro);
        setNuevas([]);
    }

    return (
        <>
            <header className="hidden items-end justify-between md:flex">
                <Titulo sobretitulo={sobretitulo} texto={titulo} />
                <div className="flex items-center gap-3">
                    <Campana cantidad={nuevas.length} onClick={() => setVentana("notificaciones")} />
                    <Boton onClick={() => ir("registro")}>
                        <LuUpload size={18} />
                        Subir imagen
                    </Boton>
                </div>
            </header>

            <header className="flex items-center justify-between md:hidden">
                <div className="flex items-center gap-2.5">
                    <LogoFlor size={26} clase="text-vino-oscuro" />
                    <span className="font-titulo text-[26px]">Muralia</span>
                </div>
                <div className="flex items-center gap-1">
                    <Campana cantidad={nuevas.length} onClick={() => setVentana("notificaciones")} transparente />
                    <button
                        type="button"
                        title="Mi cuenta"
                        onClick={() => setVentana("cuenta")}
                        className="cursor-pointer"
                    >
                        <Avatar usuario={usuario} tamano="h-7 w-7 text-[10px]" />
                    </button>
                </div>
            </header>
            {tituloMovil && (
                <div className="md:hidden">
                    <Titulo sobretitulo={sobretitulo} texto={titulo} />
                </div>
            )}

            {ventana === "notificaciones" && (
                <VentanaNotificaciones nuevas={nuevas} ir={ir} alLimpiar={limpiar} alCerrar={() => setVentana(null)} />
            )}
            {ventana === "cuenta" && (
                <VentanaCuenta usuario={usuario} ir={ir} alSalir={alSalir} alCerrar={() => setVentana(null)} />
            )}
        </>
    );
}

export default Encabezado;
