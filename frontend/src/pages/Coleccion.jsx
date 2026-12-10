import { LuUpload } from "react-icons/lu";
import { useEffect, useState } from "react";
import Campana from "../molecules/Campana";
import TarjetaImagen from "../molecules/TarjetaImagen";
import TarjetaSkeleton from "../molecules/TarjetaSkeleton";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";
import useNotificaciones from "../servicios/useNotificaciones";
import { USUARIO_ACTUAL, colorAvatar, iniciales, llamarApi, usuarioActual } from "../servicios/api";
import LogoFlor from "../atoms/LogoFlor";

const ALTURAS = ["media", "alta", "baja", "media"];

const COLECCIONES = {
    "mis-imagenes": {
        sobretitulo: "Tu colección",
        titulo: "Mis imágenes",
        ruta: "/imagenes?usuario_id=" + USUARIO_ACTUAL,
        vacio: "Todavía no has subido imágenes. Usa el botón «Subir imagen».",
    },
    favoritos: {
        sobretitulo: "Te gustan",
        titulo: "Favoritos",
        ruta: "/imagenes/me-gusta",
        vacio: "Aún no le diste me gusta a ninguna imagen. Toca el corazón ♡ en la galería.",
    },
    guardados: {
        sobretitulo: "Tu colección guardada",
        titulo: "Guardados",
        ruta: "/imagenes/guardadas",
        vacio: "Aún no tienes imágenes guardadas. Abre una imagen y presiona «Guardar».",
    },
};

function Coleccion({ tipo }) {
    const coleccion = COLECCIONES[tipo];
    const usuario = usuarioActual();
    const [imagenes, setImagenes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const { nuevas } = useNotificaciones();

    useEffect(() => {
        llamarApi(
            "GET",
            coleccion.ruta,
            null,
            (lista) => {
                setImagenes(lista);
                setCargando(false);
            },
            (texto) => {
                setError(texto);
                setCargando(false);
            },
        );
    }, []);

    function actualizarImagen(cambiada) {
        if (tipo === "favoritos" && !cambiada.le_gusta) {
            setImagenes(imagenes.filter((imagen) => imagen.id !== cambiada.id));
            return;
        }
        setImagenes(imagenes.map((imagen) => (imagen.id === cambiada.id ? cambiada : imagen)));
    }

    let contador = "";
    let mensaje = "";
    if (error) {
        mensaje = error;
    } else if (!cargando) {
        contador = imagenes.length + (imagenes.length === 1 ? " imagen" : " imágenes");
        if (imagenes.length === 0) {
            mensaje = coleccion.vacio;
        }
    }

    return (
        <div className="pagina">
            <BarraLateral activo={tipo} />

            <main className="contenido">
                <header className="encabezado solo-escritorio">
                    <div>
                        <p className="sobretitulo">{coleccion.sobretitulo}</p>
                        <h1 className="titulo">{coleccion.titulo}</h1>
                    </div>
                    <div className="encabezado-botones">
                        <Campana
                            href="../02-galeria-principal/index.html#notificaciones"
                            clase="boton-redondo"
                            cantidad={nuevas.length}
                        />
                        <a href="../03-registro-imagen/index.html" className="boton boton-verde">
                            <LuUpload size={18} color="white" />
                            Subir imagen
                        </a>
                    </div>
                </header>

                <header className="encabezado-movil solo-movil">
                    <div className="logo">
                        <LogoFlor size={26} color="var(--uide-vino-oscuro)" />
                        <span className="logo-texto">Muralia</span>
                    </div>
                    <div className="encabezado-botones">
                        <Campana
                            href="../02-galeria-principal/index.html#notificaciones"
                            clase="boton-transparente"
                            cantidad={nuevas.length}
                        />
                        <a
                            href="../02-galeria-principal/index.html#cuenta"
                            className={"avatar " + colorAvatar(usuario.id) + " avatar-pequeno"}
                        >
                            {iniciales(usuario.nombre)}
                        </a>
                    </div>
                </header>

                <div className="solo-movil">
                    <p className="sobretitulo">{coleccion.sobretitulo}</p>
                    <h1 className="titulo">{coleccion.titulo}</h1>
                </div>

                <p className="contador" id="contador">
                    {contador}
                </p>

                <section className="galeria" id="galeria">
                    {cargando && ALTURAS.map((altura, index) => <TarjetaSkeleton key={index} altura={altura} />)}
                    {imagenes.map((imagen, posicion) => (
                        <TarjetaImagen
                            key={imagen.id}
                            imagen={imagen}
                            altura={ALTURAS[posicion % 4]}
                            onCambio={actualizarImagen}
                        />
                    ))}
                </section>
                <p className="mensaje-coleccion" id="mensaje">
                    {mensaje}
                </p>
            </main>

            <BarraPestanas activa={tipo} buscarEnEstaPagina={false} />
        </div>
    );
}

export default Coleccion;
