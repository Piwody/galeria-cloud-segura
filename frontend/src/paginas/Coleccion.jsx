import { useEffect, useState } from "react";
import Campana from "../molecules/Campana.jsx";
import TarjetaImagen from "../molecules/TarjetaImagen.jsx";
import BarraLateral from "../organism/BarraLateral.jsx";
import BarraPestanas from "../organism/BarraPestanas.jsx";
import useNotificaciones from "../servicios/useNotificaciones.js";
import { USUARIO_ACTUAL, colorAvatar, iniciales, llamarApi, usuarioActual } from "../servicios/api.js";

const ALTURAS = ["media", "alta", "baja", "media"];

// Mis imágenes (06), Favoritos (07, las que le dio me gusta) y Guardados (09):
// muestran solo lo del usuario que inició sesión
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
        // En Favoritos, si se quita el me gusta la imagen sale de la lista
        if (tipo === "favoritos" && !cambiada.le_gusta) {
            setImagenes(imagenes.filter((imagen) => imagen.id !== cambiada.id));
            return;
        }
        setImagenes(imagenes.map((imagen) => (imagen.id === cambiada.id ? cambiada : imagen)));
    }

    let contador = "";
    let mensaje = "";
    if (cargando) {
        contador = "Cargando…";
    } else if (error) {
        mensaje = error;
    } else {
        contador = imagenes.length + (imagenes.length === 1 ? " imagen" : " imágenes");
        if (imagenes.length === 0) {
            mensaje = coleccion.vacio;
        }
    }

    return (
        <div class="pagina">
            <BarraLateral activo={tipo} />

            <main class="contenido">
                <header class="encabezado solo-escritorio">
                    <div>
                        <p class="sobretitulo">{coleccion.sobretitulo}</p>
                        <h1 class="titulo">{coleccion.titulo}</h1>
                    </div>
                    <div class="encabezado-botones">
                        <Campana
                            href="../02-galeria-principal/index.html#notificaciones"
                            clase="boton-redondo"
                            cantidad={nuevas.length}
                        />
                        <a href="../03-registro-imagen/index.html" class="boton boton-verde">
                            <img src="img/subir-blanco.svg" alt="" width="18" height="18" />
                            Subir imagen
                        </a>
                    </div>
                </header>

                <header class="encabezado-movil solo-movil">
                    <div class="logo">
                        <img src="img/flor-oscura.svg" alt="" width="26" height="26" />
                        <span class="logo-texto">Muralia</span>
                    </div>
                    <div class="encabezado-botones">
                        <Campana
                            href="../02-galeria-principal/index.html#notificaciones"
                            clase="boton-transparente"
                            cantidad={nuevas.length}
                        />
                        <a
                            href="../02-galeria-principal/index.html#cuenta"
                            class={"avatar " + colorAvatar(usuario.id) + " avatar-pequeno"}
                        >
                            {iniciales(usuario.nombre)}
                        </a>
                    </div>
                </header>

                <div class="solo-movil">
                    <p class="sobretitulo">{coleccion.sobretitulo}</p>
                    <h1 class="titulo">{coleccion.titulo}</h1>
                </div>

                <p class="contador" id="contador">
                    {contador}
                </p>

                <section class="galeria" id="galeria">
                    {imagenes.map((imagen, posicion) => (
                        <TarjetaImagen
                            key={imagen.id}
                            imagen={imagen}
                            altura={ALTURAS[posicion % 4]}
                            onCambio={actualizarImagen}
                        />
                    ))}
                </section>
                <p class="mensaje-coleccion" id="mensaje">
                    {mensaje}
                </p>
            </main>

            <BarraPestanas activa={tipo} buscarEnEstaPagina={false} />
        </div>
    );
}

export default Coleccion;
