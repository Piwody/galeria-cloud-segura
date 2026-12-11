import { LuChevronLeft } from "react-icons/lu";
import { useEffect, useState } from "react";
import BarraLateral from "../organism/BarraLateral";
import BotonesImagen from "../organism/BotonesImagen";
import InfoImagen from "../organism/InfoImagen";
import VentanaCompartir from "../organism/VentanaCompartir";
import VentanaEliminarImagen from "../organism/VentanaEliminarImagen";
import VisorImagen from "../organism/VisorImagen";
import {
    API_URL,
    SIN_CONEXION,
    USUARIO_ACTUAL,
    idDeLaDireccion,
    revisarRespuesta,
    textoDelError,
    token,
    usuarioActual,
} from "../servicios/api";

function debeContarVista(imagenId) {
    try {
        const vistas = JSON.parse(sessionStorage.getItem("muralia_vistas") || "[]");
        if (vistas.includes(imagenId)) {
            return false;
        }
        vistas.push(imagenId);
        sessionStorage.setItem("muralia_vistas", JSON.stringify(vistas));
        return true;
    } catch (error) {
        return false;
    }
}

function nombreDeDescarga(imagen) {
    const extension = "." + imagen.formato.toLowerCase();
    let nombre = imagen.archivo || imagen.titulo;
    if (!nombre.toLowerCase().endsWith(extension)) {
        nombre = nombre + extension;
    }
    return nombre;
}

function DetalleImagen() {
    const id = idDeLaDireccion();
    const [imagen, setImagen] = useState(null);
    const [error, setError] = useState("");
    const [delAutor, setDelAutor] = useState([]);
    const [copiado, setCopiado] = useState(false);
    const [descargando, setDescargando] = useState(false);
    const [errorEliminar, setErrorEliminar] = useState("");

    useEffect(() => {
        // Sin id en la dirección se abre la imagen más reciente
        if (!id) {
            fetch(API_URL + "/imagenes", { headers: { Authorization: "Bearer " + token() } })
                .then((res) => revisarRespuesta(res))
                .then((data) => {
                    if (data.detail) {
                        setError(textoDelError(data));
                    } else if (data.length === 0) {
                        setError("Todavía no hay imágenes.");
                    } else {
                        location.replace("index.html?id=" + data[0].id);
                    }
                })
                .catch(() => setError(SIN_CONEXION));
            return;
        }
        fetch(API_URL + "/imagenes/" + id + "?contar_vista=" + debeContarVista(id), {
            headers: { Authorization: "Bearer " + token() },
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setError(textoDelError(data));
                    return;
                }
                setImagen(data);
                document.title = data.titulo + " · Muralia";
                cargarDelAutor(data);
            })
            .catch(() => setError(SIN_CONEXION));
    }, []);

    function cargarDelAutor(datos) {
        fetch(API_URL + "/imagenes?usuario_id=" + datos.usuario.id, { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (!data.detail) setDelAutor(data.filter((otra) => otra.id !== datos.id).slice(0, 4));
            })
            .catch(() => {});
    }

    function alternarGuardada() {
        if (imagen === null || USUARIO_ACTUAL === null) {
            return;
        }
        const antes = imagen;
        setImagen({ ...imagen, guardada: !imagen.guardada });
        fetch(API_URL + "/imagenes/" + imagen.id + "/guardar", {
            method: "POST",
            headers: { Authorization: "Bearer " + token() },
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setImagen(antes);
                    return;
                }
                setImagen({ ...antes, guardada: data.guardada });
            })
            .catch(() => setImagen(antes));
    }

    function descargar(evento) {
        evento.preventDefault();
        if (imagen === null || descargando) {
            return;
        }
        setDescargando(true);
        fetch(imagen.url, { mode: "cors", cache: "no-store" })
            .then((respuesta) => {
                if (!respuesta.ok) {
                    throw new Error("HTTP " + respuesta.status);
                }
                return respuesta.blob();
            })
            .then((archivo) => {
                const enlace = document.createElement("a");
                enlace.href = URL.createObjectURL(archivo);
                enlace.download = nombreDeDescarga(imagen);
                document.body.appendChild(enlace);
                enlace.click();
                enlace.remove();
                setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
            })
            .catch(() => {
                alert("No se pudo descargar la imagen. Revisa tu conexión e inténtalo de nuevo.");
            })
            .finally(() => setDescargando(false));
    }

    function copiarEnlace() {
        const campo = document.getElementById("enlace-compartir");
        function avisarCopiado() {
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2000);
        }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(campo.value).then(avisarCopiado);
        } else {
            campo.select();
            document.execCommand("copy");
            avisarCopiado();
        }
    }

    function eliminar() {
        fetch(API_URL + "/imagenes/" + imagen.id, {
            method: "DELETE",
            headers: { Authorization: "Bearer " + token() },
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setErrorEliminar(textoDelError(data));
                    return;
                }
                location.href = "../06-mis-imagenes/index.html";
            })
            .catch(() => setErrorEliminar(SIN_CONEXION));
    }

    const esAutor = imagen !== null && imagen.usuario.id === USUARIO_ACTUAL;
    const guardada = imagen !== null && Boolean(imagen.guardada);
    const cargando = imagen === null && error === "";

    return (
        <>
            <div className={esAutor ? "pagina es-autor" : "pagina"}>
                <BarraLateral activo="galeria" />

                <main className="contenido">
                    <header className="barra-superior solo-escritorio">
                        <a href="../02-galeria-principal/index.html" className="boton boton-blanco">
                            <LuChevronLeft size={18} color="var(--uide-vino-oscuro)" />
                            Volver
                        </a>
                        <p className="vista-como">{"Vista como: " + usuarioActual().rol}</p>
                    </header>

                    <div className="cuerpo">
                        <VisorImagen
                            imagen={imagen}
                            cargando={cargando}
                            guardada={guardada}
                            alCambiar={setImagen}
                            alGuardar={alternarGuardada}
                            delAutor={delAutor}
                        />
                        <section className="informacion">
                            <InfoImagen imagen={imagen} cargando={cargando} error={error} alCambiar={setImagen} />
                            <BotonesImagen
                                imagen={imagen}
                                guardada={guardada}
                                alGuardar={alternarGuardada}
                                descargando={descargando}
                                alDescargar={descargar}
                            />
                        </section>
                    </div>
                </main>
            </div>

            <VentanaCompartir imagen={imagen} copiado={copiado} alCopiar={copiarEnlace} />
            <VentanaEliminarImagen error={errorEliminar} alEliminar={eliminar} />
        </>
    );
}

export default DetalleImagen;
