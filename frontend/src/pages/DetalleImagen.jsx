import { FaCircle } from "react-icons/fa";
import { LuBookmark, LuChevronLeft, LuDownload, LuEye, LuPencil, LuShare2, LuTrash2 } from "react-icons/lu";
import { useEffect, useState } from "react";
import Avatar from "../atoms/Avatar";
import Skeleton from "../atoms/Skeleton";
import BotonMeGusta from "../atoms/BotonMeGusta";
import Ventana from "../molecules/Ventana";
import BarraLateral from "../organism/BarraLateral";
import {
    USUARIO_ACTUAL,
    fechaCorta,
    formatoNumero,
    hora,
    idDeLaDireccion,
    llamarApi,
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
        if (!id) {
            llamarApi(
                "GET",
                "/imagenes",
                null,
                (imagenes) => {
                    if (imagenes.length === 0) {
                        setError("Todavía no hay imágenes.");
                    } else {
                        location.replace("index.html?id=" + imagenes[0].id);
                    }
                },
                setError,
            );
            return;
        }
        llamarApi(
            "GET",
            "/imagenes/" + id + "?contar_vista=" + debeContarVista(id),
            null,
            (datos) => {
                setImagen(datos);
                document.title = datos.titulo + " · Muralia";
                llamarApi(
                    "GET",
                    "/imagenes?usuario_id=" + datos.usuario.id,
                    null,
                    (lista) => setDelAutor(lista.filter((otra) => otra.id !== datos.id).slice(0, 4)),
                    () => {},
                );
            },
            setError,
        );
    }, []);

    function alternarGuardada() {
        if (imagen === null || USUARIO_ACTUAL === null) {
            return;
        }
        const antes = imagen;
        setImagen({ ...imagen, guardada: !imagen.guardada });
        llamarApi(
            "POST",
            "/imagenes/" + imagen.id + "/guardar",
            null,
            (respuesta) => setImagen({ ...antes, guardada: respuesta.guardada }),
            () => setImagen(antes),
        );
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
        llamarApi(
            "DELETE",
            "/imagenes/" + imagen.id,
            null,
            () => {
                location.href = "../06-mis-imagenes/index.html";
            },
            setErrorEliminar,
        );
    }

    const usuario = usuarioActual();
    const esAutor = imagen !== null && imagen.usuario.id === USUARIO_ACTUAL;
    const guardada = imagen !== null && Boolean(imagen.guardada);
    const fecha = imagen ? fechaCorta(imagen.fecha_registro) : "";
    const enlaceEditar = imagen ? "../03-registro-imagen/index.html?id=" + imagen.id : "#";
    const claseGuardar = guardada ? " boton-guardada" : "";

    const cargando = imagen === null && error === "";
    let titulo = "";
    if (error) {
        titulo = "No se pudo cargar la imagen";
    } else if (imagen) {
        titulo = imagen.titulo;
    }

    return (
        <>
            <div class={esAutor ? "pagina es-autor" : "pagina"}>
                <BarraLateral activo="galeria" />

                <main class="contenido">
                    <header class="barra-superior solo-escritorio">
                        <a href="../02-galeria-principal/index.html" class="boton boton-blanco">
                            <LuChevronLeft size={18} color="#013E37" />
                            Volver
                        </a>
                        <p class="vista-como">{"Vista como: " + usuario.rol}</p>
                    </header>

                    <div class="cuerpo">
                        <section class="visor">
                            <div class="imagen-principal">
                                {cargando && <Skeleton clase="skeleton-visor" />}
                                {imagen && (
                                    <img
                                        class="imagen-principal-img"
                                        id="imagen"
                                        src={imagen.url}
                                        alt={imagen.titulo}
                                    />
                                )}

                                <div class="acciones-flotantes solo-movil">
                                    <a href="../02-galeria-principal/index.html" class="boton-icono">
                                        <LuChevronLeft size={18} color="#013E37" title="Volver" />
                                    </a>
                                    <div class="acciones-flotantes-derecha">
                                        {imagen && (
                                            <BotonMeGusta
                                                imagen={imagen}
                                                onCambio={setImagen}
                                                clase="boton-icono"
                                                soloIcono={true}
                                            />
                                        )}
                                        <a href="#compartir" class="boton-icono">
                                            <LuShare2 size={18} color="#013E37" title="Compartir" />
                                        </a>
                                        <button
                                            type="button"
                                            class={"boton-icono guardar" + claseGuardar}
                                            title={guardada ? "Quitar de guardadas" : "Guardar"}
                                            aria-pressed={guardada ? "true" : "false"}
                                            onClick={alternarGuardada}
                                        >
                                            <LuBookmark size={18} title="Guardar" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="mas-del-autor solo-escritorio" id="mas-del-autor">
                                <p id="mas-del-autor-titulo">
                                    {delAutor.length > 0 ? "Más de " + imagen.usuario.nombre : ""}
                                </p>
                                {delAutor.map((otra) => (
                                    <a
                                        key={otra.id}
                                        class="miniatura"
                                        href={"index.html?id=" + otra.id}
                                        title={otra.titulo}
                                    >
                                        <img src={otra.url} alt={otra.titulo} width="56" height="56" />
                                    </a>
                                ))}
                            </div>
                        </section>

                        <section class="informacion">
                            <div class="cabecera">
                                <div class="insignias">
                                    <span class="insignia insignia-crema">
                                        <FaCircle size={6} color="#013E37" />
                                        <span id="insignia-categoria">{imagen ? imagen.categoria.nombre : "…"}</span>
                                    </span>
                                    <span class="insignia insignia-verde">
                                        <FaCircle size={6} color="#0A5A50" />
                                        <span id="insignia-visibilidad">{imagen ? imagen.visibilidad : "…"}</span>
                                    </span>
                                </div>
                                {cargando ? (
                                    <>
                                        <Skeleton clase="skeleton-titulo grande" />
                                        <Skeleton clase="skeleton-linea" />
                                        <Skeleton clase="skeleton-linea corta" />
                                    </>
                                ) : (
                                    <>
                                        <h1 class="titulo" id="titulo">
                                            {titulo}
                                        </h1>
                                        <p class="descripcion" id="descripcion">
                                            {error ? error : imagen.descripcion}
                                        </p>
                                    </>
                                )}
                                <div class="estadisticas solo-escritorio">
                                    <span class="estadistica" id="estadistica-me-gusta">
                                        {imagen && (
                                            <BotonMeGusta imagen={imagen} onCambio={setImagen} conTexto={true} />
                                        )}
                                    </span>
                                    <span class="estadistica">
                                        <LuEye size={16} color="#5E6F6B" />
                                        <span>
                                            <span id="dato-vistas">{imagen ? formatoNumero(imagen.vistas) : "0"}</span>{" "}
                                            vistas
                                        </span>
                                    </span>
                                </div>
                            </div>

                            <hr class="solo-escritorio" />

                            <div class="bloque solo-escritorio">
                                <h2 class="bloque-titulo">Información de la imagen</h2>
                                <dl class="datos">
                                    <div class="dato">
                                        <dt>Categoría</dt>
                                        <dd id="dato-categoria">{imagen ? imagen.categoria.nombre : "…"}</dd>
                                    </div>
                                    <div class="dato">
                                        <dt>Fecha de registro</dt>
                                        <dd id="dato-fecha">
                                            {imagen ? fecha + " · " + hora(imagen.fecha_registro) : "…"}
                                        </dd>
                                    </div>
                                    <div class="dato">
                                        <dt>Formato</dt>
                                        <dd id="dato-formato">{imagen ? imagen.formato : "…"}</dd>
                                    </div>
                                    <div class="dato">
                                        <dt>Tamaño</dt>
                                        <dd id="dato-tamano">{imagen ? imagen.tamano_kb + " KB" : "…"}</dd>
                                    </div>
                                    <div class="dato">
                                        <dt>Almacenamiento</dt>
                                        <dd>Amazon S3</dd>
                                    </div>
                                </dl>
                            </div>

                            <hr class="solo-escritorio" />

                            {imagen && (
                                <div class="bloque">
                                    <h2 class="bloque-titulo solo-escritorio">Autor</h2>
                                    <div class="responsable">
                                        <Avatar usuario={imagen.usuario} />
                                        <div class="responsable-datos">
                                            <p class="responsable-nombre" id="responsable-nombre">
                                                {imagen.usuario.nombre}
                                            </p>
                                            <p class="responsable-detalle">
                                                <span class="solo-escritorio" id="responsable-correo">
                                                    {imagen.usuario.correo}
                                                </span>
                                                <span class="solo-movil" id="responsable-fecha">
                                                    {"Autor · " + fecha}
                                                </span>
                                            </p>
                                        </div>
                                        <span class="insignia insignia-verde">
                                            <FaCircle class="solo-escritorio" size={6} color="#0A5A50" />
                                            <span id="responsable-rol">{imagen.usuario.rol}</span>
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div class="datos-movil solo-movil">
                                <div class="dato-movil">
                                    <p>Formato</p>
                                    <p class="dato-movil-valor" id="movil-formato">
                                        {imagen ? imagen.formato : ""}
                                    </p>
                                </div>
                                <div class="dato-movil">
                                    <p>Tamaño</p>
                                    <p class="dato-movil-valor" id="movil-tamano">
                                        {imagen ? imagen.tamano_kb + " KB" : ""}
                                    </p>
                                </div>
                                <div class="dato-movil">
                                    <p>Visibilidad</p>
                                    <p class="dato-movil-valor" id="movil-visibilidad">
                                        {imagen ? imagen.visibilidad : ""}
                                    </p>
                                </div>
                            </div>

                            <hr class="solo-escritorio" />

                            <div class="bloque solo-escritorio">
                                <h2 class="bloque-titulo">Acciones disponibles</h2>
                                <div class="fila-botones">
                                    <a
                                        href="#"
                                        class="boton boton-descargar descargar"
                                        style={{ pointerEvents: descargando ? "none" : "" }}
                                        onClick={descargar}
                                    >
                                        <LuDownload size={18} />
                                        Descargar
                                    </a>
                                    <a href="#compartir" class="boton boton-blanco">
                                        <LuShare2 size={18} color="#013E37" />
                                        Compartir
                                    </a>
                                    <button
                                        type="button"
                                        class={"boton boton-blanco guardar" + claseGuardar}
                                        title={guardada ? "Quitar de guardadas" : "Guardar"}
                                        aria-pressed={guardada ? "true" : "false"}
                                        onClick={alternarGuardada}
                                    >
                                        <LuBookmark size={18} />
                                        <span class="guardar-texto">{guardada ? "Guardada" : "Guardar"}</span>
                                    </button>
                                </div>
                                <div class="fila-botones">
                                    <a href={enlaceEditar} class="boton boton-crema editar solo-autor">
                                        <LuPencil size={18} color="#013E37" />
                                        Editar información
                                    </a>
                                    <a href="#eliminar" class="boton boton-vino solo-autor">
                                        <LuTrash2 size={18} color="white" />
                                        Eliminar
                                    </a>
                                </div>
                            </div>

                            <div class="acciones-movil solo-movil">
                                <a href="#" class="boton boton-descargar descargar" onClick={descargar}>
                                    <LuDownload size={18} />
                                    Descargar
                                </a>
                                <a href={enlaceEditar} class="boton-icono boton-icono-grande editar solo-autor">
                                    <LuPencil size={18} color="#013E37" title="Editar" />
                                </a>
                                <a href="#eliminar" class="boton-icono boton-icono-grande boton-icono-vino solo-autor">
                                    <LuTrash2 size={18} color="#963F38" title="Eliminar" />
                                </a>
                            </div>
                        </section>
                    </div>
                </main>
            </div>

            <Ventana id="compartir">
                <h2>Compartir imagen</h2>
                <p>Copia este enlace para compartir la imagen.</p>
                <input
                    class="enlace"
                    type="text"
                    id="enlace-compartir"
                    readOnly
                    value={imagen ? location.origin + location.pathname + "?id=" + imagen.id : ""}
                />
                <button type="button" class="boton boton-verde" id="copiar-enlace" onClick={copiarEnlace}>
                    {copiado ? "¡Enlace copiado!" : "Copiar"}
                </button>
            </Ventana>

            <Ventana id="eliminar">
                <h2>¿Eliminar imagen?</h2>
                <p>La imagen se quitará de la galería y se borrará del servidor.</p>
                <p class="mensaje-error" id="mensaje-eliminar">
                    {errorEliminar}
                </p>
                <div class="ventana-botones">
                    <a href="#" class="boton boton-blanco">
                        Cancelar
                    </a>
                    <button type="button" class="boton boton-vino" id="confirmar-eliminar" onClick={eliminar}>
                        Eliminar
                    </button>
                </div>
            </Ventana>
        </>
    );
}

export default DetalleImagen;
