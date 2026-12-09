import { useEffect, useState } from "react";
import Ventana from "../molecules/Ventana.jsx";
import BarraLateralRegistro from "../organism/BarraLateralRegistro.jsx";
import { USUARIO_ACTUAL, cerrarVentana, esAdministrador, idDeLaDireccion, llamarApi } from "../servicios/api.js";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANO_MAXIMO = 10 * 1024 * 1024;

function tamanoLegible(bytes) {
    if (bytes > 1024 * 1024) {
        return (bytes / 1024 / 1024).toFixed(1) + " MB";
    }
    return Math.round(bytes / 1024) + " KB";
}

// Revisa el formulario antes de enviarlo. Devuelve el primer problema encontrado o "" si todo está bien.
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
        url: "assets/imagen.svg",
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
        // Modo edición: se llena el formulario con los datos de la imagen
        llamarApi(
            "GET",
            "/imagenes/" + idEditar,
            null,
            (imagen) => {
                if (imagen.usuario.id !== USUARIO_ACTUAL) {
                    // Solo el autor puede editar: si no lo es, vuelve al detalle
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

    // Paso 1: la API firma un permiso temporal para subir el archivo a S3
    function pedirPermisoDeSubida() {
        setEstado({ texto: "Preparando la subida a AWS S3", avance: "20%" });
        const solicitud = {
            tipo: archivo.type,
            tamano: archivo.size,
            categoria_id: Number(datos.categoria_id),
        };
        llamarApi("POST", "/imagenes/subida", solicitud, subirAS3, mostrarError);
    }

    // Paso 2: el navegador sube el archivo directo al bucket de imágenes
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

    // Paso 3: la API guarda los datos de la imagen y la galería se actualiza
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
            <div class="app">
                <BarraLateralRegistro />
                <main class="principal">
                    <nav class="migas" aria-label="Ruta de navegación">
                        <a href="../02-galeria-principal/index.html">Galería</a>
                        <img class="icono" src="assets/derecha.svg" alt="" />
                        <strong>{idEditar ? "Editar imagen" : "Subir imagen"}</strong>
                    </nav>
                    <header class="encabezado">
                        <a href="../02-galeria-principal/index.html" class="volver" aria-label="Volver a la galería">
                            <img class="icono" src="assets/izquierda.svg" alt="" />
                        </a>
                        <div>
                            {idEditar ? (
                                <h1 id="titulo-pagina">Editar imagen</h1>
                            ) : (
                                <h1 id="titulo-pagina">
                                    <span class="solo-movil">Registrar imagen</span>
                                    <span class="solo-grande">Registrar nueva imagen</span>
                                </h1>
                            )}
                            <p class="descripcion">Completa la información para publicar tu imagen en la galería.</p>
                        </div>
                    </header>
                    <form class="formulario" id="formulario" onSubmit={enviar} noValidate>
                        <section class="paso paso-archivo">
                            <h2>1. Selecciona tu imagen</h2>
                            <input
                                type="file"
                                id="archivo"
                                name="archivo"
                                class="oculto"
                                accept="image/jpeg,image/png,image/webp"
                                disabled={Boolean(idEditar)}
                                onChange={elegirArchivo}
                            />
                            {!idEditar && (
                                <label htmlFor="archivo" class="zona-carga">
                                    <span class="icono-carga">
                                        <img class="icono" src="assets/subir-zona.svg" alt="" />
                                    </span>
                                    <span class="carga-titulo">
                                        <span class="solo-movil">Toca para elegir una imagen</span>
                                        <span class="solo-grande">Arrastra y suelta tu imagen aquí</span>
                                    </span>
                                    <span class="carga-o solo-grande">o</span>
                                    <span class="boton-archivo solo-grande">
                                        <svg class="icono" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
                                            <path d="M14 3v5h5" />
                                        </svg>
                                        Seleccionar archivo
                                    </span>
                                    <span class="carga-formatos">
                                        <span class="solo-movil">Galería o cámara · JPG, PNG · máx. 10 MB</span>
                                        <span class="solo-grande">
                                            Formatos permitidos: JPG, PNG, WEBP · Tamaño máximo 10 MB
                                        </span>
                                    </span>
                                </label>
                            )}
                            {hayArchivo && (
                                <div class="archivo" id="archivo-elegido">
                                    <div class="archivo-imagen">
                                        <img id="archivo-vista" src={vista.url} alt="" />
                                    </div>
                                    <div class="archivo-datos">
                                        <p class="archivo-fila">
                                            <strong id="archivo-nombre">{vista.nombre}</strong>
                                            <span id="archivo-tamano">{vista.tamano}</span>
                                        </p>
                                        <div class="progreso">
                                            <span id="archivo-progreso" style={{ width: estado.avance }}></span>
                                        </div>
                                        <p class="archivo-estado" id="archivo-estado">
                                            {estado.texto}
                                        </p>
                                    </div>
                                    {!idEditar && (
                                        <button
                                            type="button"
                                            class="archivo-cerrar"
                                            id="quitar-archivo"
                                            disabled={enviando}
                                            onClick={quitarArchivo}
                                        >
                                            <img src="assets/cerrar.svg" alt="Quitar archivo" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </section>
                        <section class="paso paso-info">
                            <h2>2. Información de la imagen</h2>
                            <div class="campo">
                                <label htmlFor="titulo">Título o nombre *</label>
                                <div class="entrada">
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
                            <div class="campo">
                                <label htmlFor="categoria">Categoría *</label>
                                <div class="entrada">
                                    <img class="icono" src="assets/etiqueta.svg" alt="" />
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
                                    <a href="#nueva-categoria" class="enlace-campo">
                                        + Nueva categoría
                                    </a>
                                )}
                            </div>
                            <div class="campo">
                                <label htmlFor="descripcion">Descripción</label>
                                <textarea
                                    id="descripcion"
                                    name="descripcion"
                                    maxLength="500"
                                    placeholder="Describe tu imagen"
                                    value={datos.descripcion}
                                    onChange={(e) => cambiarDato("descripcion", e.target.value)}
                                ></textarea>
                                <p class="contador" id="contador">
                                    {datos.descripcion.length + " / 500 caracteres"}
                                </p>
                            </div>
                            <div class="campo">
                                <span class="etiqueta-campo" id="etiqueta-visibilidad">
                                    Visibilidad
                                </span>
                                <div class="visibilidad" role="radiogroup" aria-labelledby="etiqueta-visibilidad">
                                    <input
                                        type="radio"
                                        id="publica"
                                        name="visibilidad"
                                        value="Pública"
                                        checked={datos.visibilidad === "Pública"}
                                        onChange={(e) => cambiarDato("visibilidad", e.target.value)}
                                    />
                                    <label htmlFor="publica">
                                        <img class="icono" src="assets/world.png" alt="" />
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
                                        <img class="icono" src="assets/lock.png" alt="" />
                                        Privada
                                    </label>
                                </div>
                            </div>
                            <p
                                class={mensaje.exito ? "mensaje-form exito" : "mensaje-form"}
                                id="mensaje-form"
                                role="alert"
                            >
                                {mensaje.texto}
                            </p>
                            <div class="acciones">
                                <a class="boton-cancelar" href="../02-galeria-principal/index.html">
                                    Cancelar
                                </a>
                                <button type="submit" class="boton-registrar" id="boton-registrar" disabled={enviando}>
                                    <svg class="icono" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M5 12.5l4.5 4.5L19 7" />
                                    </svg>
                                    {idEditar ? (
                                        <span id="texto-boton">{enviando ? "Guardando…" : "Guardar cambios"}</span>
                                    ) : (
                                        <span id="texto-boton">
                                            {enviando ? "Registrando…" : "Registrar"}
                                            {!enviando && <span class="solo-grande"> imagen</span>}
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
                <div class="campo">
                    <label htmlFor="nombre-categoria">Nombre *</label>
                    <div class="entrada">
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
                <div class="campo">
                    <label htmlFor="descripcion-categoria">Descripción</label>
                    <div class="entrada">
                        <input
                            type="text"
                            id="descripcion-categoria"
                            name="descripcion"
                            value={nuevaCategoria.descripcion}
                            onChange={(e) => setNuevaCategoria({ ...nuevaCategoria, descripcion: e.target.value })}
                        />
                    </div>
                </div>
                <p class="mensaje-form" id="mensaje-categoria">
                    {avisoCategoria}
                </p>
                <div class="ventana-botones">
                    <a href="#" class="boton-cancelar">
                        Cancelar
                    </a>
                    <button type="submit" class="boton-registrar">
                        Guardar
                    </button>
                </div>
            </Ventana>
        </>
    );
}

export default RegistroImagen;
