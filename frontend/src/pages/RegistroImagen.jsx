import { LuChevronLeft, LuChevronRight, LuGlobe, LuLock, LuTag, LuUpload, LuX } from "react-icons/lu";
import { useEffect, useState } from "react";
import Ventana from "../molecules/Ventana";
import BarraLateralRegistro from "../organism/BarraLateralRegistro";
import { USUARIO_ACTUAL, cerrarVentana, esAdministrador, idDeLaDireccion, llamarApi } from "../servicios/api";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANO_MAXIMO = 10 * 1024 * 1024;

function tamanoLegible(bytes) {
    if (bytes > 1024 * 1024) {
        return (bytes / 1024 / 1024).toFixed(1) + " MB";
    }
    return Math.round(bytes / 1024) + " KB";
}

function validar(datos, archivo, editando) {
    if (!editando) {
        if (!archivo) return "Elige una imagen antes de registrar.";
        if (!TIPOS_PERMITIDOS.includes(archivo.type)) return "Formato no permitido. Usa JPG, PNG o WEBP.";
        if (archivo.size > TAMANO_MAXIMO) return "La imagen pesa más de 10 MB.";
    }
    const titulo = datos.titulo.trim();
    if (titulo === "") return "Escribe el título de la imagen.";
    if (titulo.length < 2) return "El título debe tener al menos 2 caracteres.";
    if (titulo.length > 120) return "El título puede tener máximo 120 caracteres.";
    if (datos.categoria_id === "") return "Elige una categoría.";
    if (datos.descripcion.length > 500) return "La descripción puede tener máximo 500 caracteres.";
    return "";
}

function RegistroImagen() {
    const idEditar = idDeLaDireccion();
    const [categorias, setCategorias] = useState([]);
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [datos, setDatos] = useState({
        titulo: "",
        categoria_id: "",
        descripcion: "",
        visibilidad: "Pública",
    });
    const [archivo, setArchivo] = useState(null);
    const [vista, setVista] = useState({
        url: "",
        nombre: "",
        tamano: "",
    });
    const [estado, setEstado] = useState({
        texto: "Lista para subir",
        avance: "100%",
    });
    const [mensaje, setMensaje] = useState({
        texto: "",
        exito: false,
    });
    const [enviando, setEnviando] = useState(false);
    const [nuevaCategoria, setNuevaCategoria] = useState({
        nombre: "",
        descripcion: "",
    });
    const [avisoCategoria, setAvisoCategoria] = useState("");

    function cargarCategorias(seleccionada) {
        setCargandoCategorias(true);
        llamarApi(
            "GET",
            "/categorias",
            null,
            (lista) => {
                setCategorias(lista);
                setCargandoCategorias(false);
                if (seleccionada) {
                    setDatos((anteriores) => ({ ...anteriores, categoria_id: String(seleccionada) }));
                }
            },
            (texto) => {
                setCargandoCategorias(false);
                setMensaje({ texto: texto, exito: false });
            },
        );
    }

    useEffect(() => {
        if (!idEditar) {
            cargarCategorias(null);
            return;
        }
        llamarApi(
            "GET",
            "/imagenes/" + idEditar,
            null,
            (imagen) => {
                if (imagen.usuario.id !== USUARIO_ACTUAL) {
                    location.replace("../04-detalle-imagen/index.html?id=" + imagen.id);
                    return;
                }
                document.title = "Editar imagen · Muralia";
                setDatos({
                    titulo: imagen.titulo,
                    categoria_id: String(imagen.categoria.id),
                    descripcion: imagen.descripcion,
                    visibilidad: imagen.visibilidad,
                });
                setVista({
                    url: imagen.url,
                    nombre: imagen.archivo,
                    tamano: imagen.tamano_kb + " KB",
                });
                setEstado({ texto: "Imagen guardada en el servidor", avance: "100%" });
                cargarCategorias(imagen.categoria.id);
            },
            (texto) => setMensaje({ texto: texto, exito: false }),
        );
    }, []);

    function cambiarDato(campo, valor) {
        setDatos({ ...datos, [campo]: valor });
    }

    function elegirArchivo(evento) {
        const elegido = evento.target.files[0];
        if (!elegido) {
            return;
        }
        setArchivo(elegido);
        setVista({
            url: URL.createObjectURL(elegido),
            nombre: elegido.name,
            tamano: tamanoLegible(elegido.size),
        });
        setEstado({ texto: "Lista para subir", avance: "100%" });
        setMensaje({ texto: "", exito: false });
    }

    function quitarArchivo() {
        setArchivo(null);
        document.getElementById("archivo").value = "";
    }

    function mostrarError(texto) {
        setMensaje({ texto: texto, exito: false });
        setEnviando(false);
    }

    function enviar(evento) {
        evento.preventDefault();
        const problema = validar(datos, archivo, Boolean(idEditar));
        if (problema) {
            setMensaje({ texto: problema, exito: false });
            return;
        }
        setMensaje({ texto: "", exito: false });
        setEnviando(true);

        if (idEditar) {
            const cambios = {
                titulo: datos.titulo.trim(),
                descripcion: datos.descripcion,
                visibilidad: datos.visibilidad,
                categoria_id: Number(datos.categoria_id),
            };
            llamarApi(
                "PUT",
                "/imagenes/" + idEditar,
                cambios,
                (imagen) => {
                    location.href = "../04-detalle-imagen/index.html?id=" + imagen.id;
                },
                mostrarError,
            );
            return;
        }
        pedirPermisoDeSubida();
    }

    // Subida en 3 pasos: la API firma el permiso, el navegador sube a S3 y la API guarda los datos
    function pedirPermisoDeSubida() {
        setEstado({ texto: "Preparando la subida a AWS S3", avance: "20%" });
        const solicitud = {
            tipo: archivo.type,
            tamano: archivo.size,
            categoria_id: Number(datos.categoria_id),
        };
        llamarApi("POST", "/imagenes/subida", solicitud, subirAS3, mostrarError);
    }

    function subirAS3(firma) {
        setEstado({ texto: "Subiendo imagen a AWS S3", avance: "50%" });
        const formulario = new FormData();
        for (const campo in firma.campos) {
            formulario.append(campo, firma.campos[campo]);
        }
        formulario.append("file", archivo);

        fetch(firma.url_subida, { method: "POST", body: formulario })
            .then((respuesta) => {
                if (!respuesta.ok) {
                    mostrarError("AWS S3 rechazó la imagen (código " + respuesta.status + ").");
                    return;
                }
                registrarEnLaApi(firma.url_imagen);
            })
            .catch(() => {
                mostrarError("No se pudo conectar con AWS S3. Revisa el CORS del bucket.");
            });
    }

    function registrarEnLaApi(urlImagen) {
        setEstado({ texto: "Guardando en la base de datos", avance: "85%" });
        const imagen = {
            titulo: datos.titulo.trim(),
            descripcion: datos.descripcion,
            visibilidad: datos.visibilidad,
            categoria_id: Number(datos.categoria_id),
            url: urlImagen,
            nombre_archivo: archivo.name,
        };
        llamarApi(
            "POST",
            "/imagenes",
            imagen,
            (registrada) => {
                setEstado({ texto: "Imagen registrada", avance: "100%" });
                location.href = "../02-galeria-principal/index.html?nueva=" + registrada.id;
            },
            mostrarError,
        );
    }

    function guardarCategoria(evento) {
        evento.preventDefault();
        const nombre = nuevaCategoria.nombre.trim();
        if (nombre.length < 2) {
            setAvisoCategoria("El nombre debe tener al menos 2 caracteres.");
            return;
        }
        llamarApi(
            "POST",
            "/categorias",
            {
                nombre: nombre,
                descripcion: nuevaCategoria.descripcion.trim(),
            },
            (categoria) => {
                cargarCategorias(categoria.id);
                setNuevaCategoria({ nombre: "", descripcion: "" });
                setAvisoCategoria("");
                cerrarVentana();
                setMensaje({ texto: "Categoría «" + categoria.nombre + "» registrada.", exito: true });
            },
            setAvisoCategoria,
        );
    }

    const hayArchivo = archivo !== null || Boolean(idEditar);

    return (
        <>
            <div className="app">
                <BarraLateralRegistro />
                <main className="principal">
                    <nav className="migas" aria-label="Ruta de navegación">
                        <a href="../02-galeria-principal/index.html">Galería</a>
                        <LuChevronRight className="icono" color="var(--uide-gris)" />
                        <strong>{idEditar ? "Editar imagen" : "Subir imagen"}</strong>
                    </nav>
                    <header className="encabezado">
                        <a href="../02-galeria-principal/index.html" className="volver" aria-label="Volver a la galería">
                            <LuChevronLeft className="icono" color="var(--uide-vino-oscuro)" />
                        </a>
                        <div>
                            {idEditar ? (
                                <h1 id="titulo-pagina">Editar imagen</h1>
                            ) : (
                                <h1 id="titulo-pagina">
                                    <span className="solo-movil">Registrar imagen</span>
                                    <span className="solo-grande">Registrar nueva imagen</span>
                                </h1>
                            )}
                            <p className="descripcion">Completa la información para publicar tu imagen en la galería.</p>
                        </div>
                    </header>
                    <form className="formulario" id="formulario" onSubmit={enviar} noValidate>
                        <section className="paso paso-archivo">
                            <h2>1. Selecciona tu imagen</h2>
                            <input
                                type="file"
                                id="archivo"
                                name="archivo"
                                className="oculto"
                                accept="image/jpeg,image/png,image/webp"
                                disabled={Boolean(idEditar)}
                                onChange={elegirArchivo}
                            />
                            {!idEditar && (
                                <label htmlFor="archivo" className="zona-carga">
                                    <span className="icono-carga">
                                        <LuUpload className="icono" color="var(--uide-dorado-claro)" />
                                    </span>
                                    <span className="carga-titulo">
                                        <span className="solo-movil">Toca para elegir una imagen</span>
                                        <span className="solo-grande">Arrastra y suelta tu imagen aquí</span>
                                    </span>
                                    <span className="carga-o solo-grande">o</span>
                                    <span className="boton-archivo solo-grande">
                                        <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
                                            <path d="M14 3v5h5" />
                                        </svg>
                                        Seleccionar archivo
                                    </span>
                                    <span className="carga-formatos">
                                        <span className="solo-movil">Galería o cámara · JPG, PNG · máx. 10 MB</span>
                                        <span className="solo-grande">
                                            Formatos permitidos: JPG, PNG, WEBP · Tamaño máximo 10 MB
                                        </span>
                                    </span>
                                </label>
                            )}
                            {hayArchivo && (
                                <div className="archivo" id="archivo-elegido">
                                    <div className="archivo-imagen">
                                        <img id="archivo-vista" src={vista.url} alt="" />
                                    </div>
                                    <div className="archivo-datos">
                                        <p className="archivo-fila">
                                            <strong id="archivo-nombre">{vista.nombre}</strong>
                                            <span id="archivo-tamano">{vista.tamano}</span>
                                        </p>
                                        <div className="progreso">
                                            <span id="archivo-progreso" style={{ width: estado.avance }}></span>
                                        </div>
                                        <p className="archivo-estado" id="archivo-estado">
                                            {estado.texto}
                                        </p>
                                    </div>
                                    {!idEditar && (
                                        <button
                                            type="button"
                                            className="archivo-cerrar"
                                            id="quitar-archivo"
                                            disabled={enviando}
                                            onClick={quitarArchivo}
                                        >
                                            <LuX size={18} color="var(--uide-gris)" title="Quitar archivo" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </section>
                        <section className="paso paso-info">
                            <h2>2. Información de la imagen</h2>
                            <div className="campo">
                                <label htmlFor="titulo">Título o nombre *</label>
                                <div className="entrada">
                                    <input
                                        type="text"
                                        id="titulo"
                                        name="titulo"
                                        placeholder="Ej. Atardecer en la costa"
                                        maxLength="120"
                                        value={datos.titulo}
                                        onChange={(e) => cambiarDato("titulo", e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="campo">
                                <label htmlFor="categoria">Categoría *</label>
                                <div className="entrada">
                                    <LuTag className="icono" color="var(--uide-gris)" />
                                    <select
                                        id="categoria"
                                        name="categoria_id"
                                        value={datos.categoria_id}
                                        onChange={(e) => cambiarDato("categoria_id", e.target.value)}
                                    >
                                        <option value="">
                                            {cargandoCategorias ? "Cargando categorías…" : "Elige una categoría"}
                                        </option>
                                        {categorias.map((categoria) => (
                                            <option key={categoria.id} value={String(categoria.id)}>
                                                {categoria.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                {esAdministrador() && (
                                    <a href="#nueva-categoria" className="enlace-campo">
                                        + Nueva categoría
                                    </a>
                                )}
                            </div>
                            <div className="campo">
                                <label htmlFor="descripcion">Descripción</label>
                                <textarea
                                    id="descripcion"
                                    name="descripcion"
                                    maxLength="500"
                                    placeholder="Describe tu imagen"
                                    value={datos.descripcion}
                                    onChange={(e) => cambiarDato("descripcion", e.target.value)}
                                ></textarea>
                                <p className="contador" id="contador">
                                    {datos.descripcion.length + " / 500 caracteres"}
                                </p>
                            </div>
                            <div className="campo">
                                <span className="etiqueta-campo" id="etiqueta-visibilidad">
                                    Visibilidad
                                </span>
                                <div className="visibilidad" role="radiogroup" aria-labelledby="etiqueta-visibilidad">
                                    <input
                                        type="radio"
                                        id="publica"
                                        name="visibilidad"
                                        value="Pública"
                                        checked={datos.visibilidad === "Pública"}
                                        onChange={(e) => cambiarDato("visibilidad", e.target.value)}
                                    />
                                    <label htmlFor="publica">
                                        <LuGlobe className="icono" />
                                        Pública
                                    </label>
                                    <input
                                        type="radio"
                                        id="privada"
                                        name="visibilidad"
                                        value="Privada"
                                        checked={datos.visibilidad === "Privada"}
                                        onChange={(e) => cambiarDato("visibilidad", e.target.value)}
                                    />
                                    <label htmlFor="privada">
                                        <LuLock className="icono" />
                                        Privada
                                    </label>
                                </div>
                            </div>
                            <p
                                className={mensaje.exito ? "mensaje-form exito" : "mensaje-form"}
                                id="mensaje-form"
                                role="alert"
                            >
                                {mensaje.texto}
                            </p>
                            <div className="acciones">
                                <a className="boton-cancelar" href="../02-galeria-principal/index.html">
                                    Cancelar
                                </a>
                                <button type="submit" className="boton-registrar" id="boton-registrar" disabled={enviando}>
                                    <svg className="icono" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M5 12.5l4.5 4.5L19 7" />
                                    </svg>
                                    {idEditar ? (
                                        <span id="texto-boton">{enviando ? "Guardando…" : "Guardar cambios"}</span>
                                    ) : (
                                        <span id="texto-boton">
                                            {enviando ? "Registrando…" : "Registrar"}
                                            {!enviando && <span className="solo-grande"> imagen</span>}
                                        </span>
                                    )}
                                </button>
                            </div>
                        </section>
                    </form>
                </main>
            </div>

            <Ventana id="nueva-categoria" onSubmit={guardarCategoria}>
                <h2>Nueva categoría</h2>
                <div className="campo">
                    <label htmlFor="nombre-categoria">Nombre *</label>
                    <div className="entrada">
                        <input
                            type="text"
                            id="nombre-categoria"
                            name="nombre"
                            maxLength="60"
                            value={nuevaCategoria.nombre}
                            onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, nombre: e.target.value })}
                        />
                    </div>
                </div>
                <div className="campo">
                    <label htmlFor="descripcion-categoria">Descripción</label>
                    <div className="entrada">
                        <input
                            type="text"
                            id="descripcion-categoria"
                            name="descripcion"
                            value={nuevaCategoria.descripcion}
                            onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, descripcion: e.target.value })}
                        />
                    </div>
                </div>
                <p className="mensaje-form" id="mensaje-categoria">
                    {avisoCategoria}
                </p>
                <div className="ventana-botones">
                    <a href="#" className="boton-cancelar">
                        Cancelar
                    </a>
                    <button type="submit" className="boton-registrar">
                        Guardar
                    </button>
                </div>
            </Ventana>
        </>
    );
}

export default RegistroImagen;
