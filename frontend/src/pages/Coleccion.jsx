import { useEffect, useState } from "react";
import TarjetaImagen from "../molecules/TarjetaImagen";
import TarjetaSkeleton from "../molecules/TarjetaSkeleton";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";
import EncabezadoPagina from "../organism/EncabezadoPagina";
import {
    API_URL,
    SIN_CONEXION,
    USUARIO_ACTUAL,
    imagenesNuevas,
    revisarRespuesta,
    textoDelError,
    token,
} from "../servicios/api";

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
    const [imagenes, setImagenes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [nuevas, setNuevas] = useState([]);

    useEffect(() => {
        fetch(API_URL + coleccion.ruta, { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setError(textoDelError(data));
                    return;
                }
                setImagenes(data);
            })
            .catch(() => setError(SIN_CONEXION))
            .finally(() => setCargando(false));
    }, []);

    useEffect(() => {
        fetch(API_URL + "/imagenes", { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (!data.detail) setNuevas(imagenesNuevas(data));
            })
            .catch(() => {});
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
                <EncabezadoPagina
                    sobretitulo={coleccion.sobretitulo}
                    titulo={coleccion.titulo}
                    nuevas={nuevas}
                    base="../02-galeria-principal/index.html"
                />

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
