import { useEffect, useState } from "react";
import Encabezado from "../organismos/Encabezado";
import Mosaico from "../organismos/Mosaico";
import { SIN_CONEXION, pedir, textoDelError } from "../api";

// Las tres colecciones usan la misma página; cambia el título, la ruta de la API y el mensaje si está vacía
const COLECCIONES = {
    "mis-imagenes": {
        sobretitulo: "Tu colección",
        titulo: "Mis imágenes",
        ruta: "/imagenes?usuario_id=",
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

function ColeccionPage({ tipo, usuario, ir, alSalir }) {
    const coleccion = COLECCIONES[tipo];
    const [imagenes, setImagenes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const ruta = tipo === "mis-imagenes" ? coleccion.ruta + usuario.id : coleccion.ruta;
        pedir(ruta)
            .then((res) => res.json())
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

    function actualizarImagen(cambiada) {
        // En Favoritos, si le quitas el me gusta, la imagen sale de la lista
        if (tipo === "favoritos" && !cambiada.le_gusta) {
            setImagenes(imagenes.filter((imagen) => imagen.id !== cambiada.id));
            return;
        }
        setImagenes(imagenes.map((imagen) => (imagen.id === cambiada.id ? cambiada : imagen)));
    }

    return (
        <>
            <Encabezado
                sobretitulo={coleccion.sobretitulo}
                titulo={coleccion.titulo}
                tituloMovil
                usuario={usuario}
                ir={ir}
                alSalir={alSalir}
            />
            {!cargando && !error && (
                <p className="text-xs text-gris">
                    {imagenes.length + (imagenes.length === 1 ? " imagen" : " imágenes")}
                </p>
            )}
            {error && <p className="text-red-700">{error}</p>}
            {!cargando && !error && imagenes.length === 0 && <p className="text-gris">{coleccion.vacio}</p>}
            <Mosaico imagenes={imagenes} cargando={cargando} ir={ir} alCambiar={actualizarImagen} />
        </>
    );
}

export default ColeccionPage;
