import { useEffect, useRef, useState } from "react";
import Campana from "../molecules/Campana.jsx";
import BarraLateral from "../organism/BarraLateral.jsx";
import BarraPestanas from "../organism/BarraPestanas.jsx";
import Mosaico from "../organism/Mosaico.jsx";
import PanelFiltros from "../organism/PanelFiltros.jsx";
import VentanaCuenta from "../organism/VentanaCuenta.jsx";
import VentanaNotificaciones from "../organism/VentanaNotificaciones.jsx";
import useNotificaciones from "../servicios/useNotificaciones.js";
import { colorAvatar, iniciales, llamarApi, usuarioActual } from "../servicios/api.js";

const FILTROS_VACIOS = {
    visibilidad: "Todas",
    formato: "Todos",
    autor: "",
    meGusta: false,
    guardadas: false,
};

const ORDENES = [
    {
        clave: "recientes",
        texto: "Más recientes",
    },
    {
        clave: "antiguas",
        texto: "Más antiguas",
    },
    {
        clave: "gustadas",
        texto: "Más me gusta",
    },
    {
        clave: "vistas",
        texto: "Más vistas",
    },
    {
        clave: "titulo",
        texto: "Título (A–Z)",
    },
];

function cantidadDeFiltros(filtros) {
    let cantidad = 0;
    if (filtros.visibilidad !== "Todas") cantidad++;
    if (filtros.formato !== "Todos") cantidad++;
    if (filtros.autor !== "") cantidad++;
    if (filtros.meGusta) cantidad++;
    if (filtros.guardadas) cantidad++;
    return cantidad;
}

function pasaLosFiltros(imagen, texto, filtros) {
    const datos = (
        imagen.titulo +
        " " +
        imagen.descripcion +
        " " +
        imagen.usuario.nombre +
        " " +
        imagen.categoria.nombre
    ).toLowerCase();
    if (!datos.includes(texto)) return false;
    if (filtros.visibilidad !== "Todas" && imagen.visibilidad !== filtros.visibilidad) return false;
    if (filtros.formato !== "Todos" && imagen.formato !== filtros.formato) return false;
    if (filtros.autor !== "" && String(imagen.usuario.id) !== filtros.autor) return false;
    if (filtros.meGusta && !imagen.le_gusta) return false;
    if (filtros.guardadas && !imagen.guardada) return false;
    return true;
}

function ordenar(lista, orden) {
    const copia = lista.slice();
    copia.sort((a, b) => {
        if (orden === "antiguas") return a.fecha_registro.localeCompare(b.fecha_registro);
        if (orden === "gustadas") return b.me_gusta - a.me_gusta;
        if (orden === "vistas") return b.vistas - a.vistas;
        if (orden === "titulo") return a.titulo.localeCompare(b.titulo, "es");
        return b.fecha_registro.localeCompare(a.fecha_registro);
    });
    return copia;
}

// Autores que aparecen en la lista, sin repetir y ordenados por nombre
function listaDeAutores(imagenes) {
    const autores = [];
    imagenes.forEach((imagen) => {
        if (!autores.some((autor) => autor.id === imagen.usuario.id)) {
            autores.push(imagen.usuario);
        }
    });
    return autores.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

function GaleriaPrincipal() {
    const usuario = usuarioActual();
    const [imagenes, setImagenes] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaActiva, setCategoriaActiva] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [filtros, setFiltros] = useState(FILTROS_VACIOS);
    const [orden, setOrden] = useState("recientes");
    const [panelAbierto, setPanelAbierto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [aviso, setAviso] = useState("");
    const { nuevas, limpiar } = useNotificaciones();
    const herramientas = useRef(null);

    // Categorías para los chips (se piden una sola vez)
    useEffect(() => {
        llamarApi("GET", "/categorias", null, setCategorias, () => {});
    }, []);

    // Imágenes: se vuelven a pedir a la API cada vez que cambia la categoría elegida
    useEffect(() => {
        let ruta = "/imagenes";
        if (categoriaActiva !== null) {
            ruta = ruta + "?categoria_id=" + categoriaActiva;
        }
        setCargando(true);
        setError("");
        llamarApi(
            "GET",
            ruta,
            null,
            (lista) => {
                setImagenes(lista);
                setCargando(false);
            },
            (texto) => {
                setImagenes([]);
                setError(texto);
                setCargando(false);
            },
        );
    }, [categoriaActiva]);

    // Si se llega desde el registro, se avisa que la imagen nueva ya está en la galería
    useEffect(() => {
        const nueva = new URLSearchParams(location.search).get("nueva");
        if (nueva) {
            setAviso("Imagen registrada. Ya aparece en la galería.");
            history.replaceState(null, "", location.pathname);
        }
    }, []);

    // Cierra los paneles con un clic fuera de ellos o con Escape
    useEffect(() => {
        function clicFuera(evento) {
            if (herramientas.current && !herramientas.current.contains(evento.target)) {
                setPanelAbierto(null);
            }
        }
        function conEscape(evento) {
            if (evento.key === "Escape") {
                setPanelAbierto(null);
            }
        }
        document.addEventListener("click", clicFuera);
        document.addEventListener("keydown", conEscape);
        return () => {
            document.removeEventListener("click", clicFuera);
            document.removeEventListener("keydown", conEscape);
        };
    }, []);

    function alternarPanel(panel) {
        setPanelAbierto(panelAbierto === panel ? null : panel);
    }

    function cambiarFiltro(clave, valor) {
        setFiltros({ ...filtros, [clave]: valor });
    }

    // Cuando una tarjeta cambia (por ejemplo, un me gusta) se actualiza en la lista
    function actualizarImagen(cambiada) {
        setImagenes(imagenes.map((imagen) => (imagen.id === cambiada.id ? cambiada : imagen)));
    }

    const texto = busqueda.toLowerCase().trim();
    const visibles = ordenar(
        imagenes.filter((imagen) => pasaLosFiltros(imagen, texto, filtros)),
        orden,
    );
    const cantidad = cantidadDeFiltros(filtros);
    const seReduce = categoriaActiva !== null || texto !== "" || cantidad > 0;
    const textoOrden = ORDENES.find((opcion) => opcion.clave === orden).texto;

    let mensaje = "";
    if (cargando) {
        mensaje = "Cargando imágenes…";
    } else if (error) {
        mensaje = error;
    } else if (visibles.length === 0) {
        mensaje = seReduce ? "No hay imágenes con esos filtros." : "No hay imágenes para mostrar.";
    }

    return (
        <div class="pagina">
            <BarraLateral activo="galeria" />

            <main class="contenido">
                <header class="encabezado solo-escritorio">
                    <div>
                        <p class="sobretitulo">Explorar</p>
                        <h1 class="titulo">Galería</h1>
                    </div>
                    <div class="encabezado-botones">
                        <Campana href="#notificaciones" clase="boton-redondo" cantidad={nuevas.length} />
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
                        <Campana href="#notificaciones" clase="boton-transparente" cantidad={nuevas.length} />
                        <a href="#cuenta" class={"avatar " + colorAvatar(usuario.id) + " avatar-pequeno"}>
                            {iniciales(usuario.nombre)}
                        </a>
                    </div>
                </header>

                <section class="herramientas" ref={herramientas}>
                    <label class="buscador">
                        <img src="img/buscar.svg" alt="" width="18" height="18" />
                        <input
                            type="text"
                            id="buscar-escritorio"
                            placeholder="Buscar por título, descripción, autor o categoría…"
                            class="solo-escritorio"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                        <input
                            type="text"
                            id="buscar-movil"
                            placeholder="Buscar imágenes…"
                            class="solo-movil"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                    </label>
                    <div class="desplegable">
                        <button
                            type="button"
                            class="boton boton-blanco solo-escritorio"
                            onClick={() => alternarPanel("filtros")}
                        >
                            <img src="img/filtros.svg" alt="" width="18" height="18" />
                            Filtros
                            {cantidad > 0 && <span class="cuenta-filtros">{cantidad}</span>}
                        </button>
                        {panelAbierto === "filtros" && (
                            <PanelFiltros
                                filtros={filtros}
                                autores={listaDeAutores(imagenes)}
                                resultados={visibles.length}
                                cantidad={cantidad}
                                onCambiar={cambiarFiltro}
                                onLimpiar={() => setFiltros(FILTROS_VACIOS)}
                                onCerrar={() => setPanelAbierto(null)}
                            />
                        )}
                    </div>
                    <div class="desplegable">
                        <button
                            type="button"
                            class="boton boton-blanco solo-escritorio"
                            onClick={() => alternarPanel("orden")}
                        >
                            <img src="img/abajo.svg" alt="" width="18" height="18" />
                            {textoOrden}
                        </button>
                        {panelAbierto === "orden" && (
                            <div class="panel-desplegable panel-orden">
                                {ORDENES.map((opcion) => (
                                    <button
                                        key={opcion.clave}
                                        type="button"
                                        class={opcion.clave === orden ? "opcion-orden activa" : "opcion-orden"}
                                        onClick={() => {
                                            setOrden(opcion.clave);
                                            setPanelAbierto(null);
                                        }}
                                    >
                                        {opcion.texto}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <button type="button" class="boton-icono solo-movil" onClick={() => alternarPanel("filtros")}>
                        <img src="img/filtros.svg" alt="Filtros" width="18" height="18" />
                    </button>
                </section>

                <section class="categorias">
                    <nav class="chips" id="chips">
                        <button
                            type="button"
                            class={categoriaActiva === null ? "chip activa" : "chip"}
                            onClick={() => setCategoriaActiva(null)}
                        >
                            Todas
                        </button>
                        {categorias.map((categoria) => (
                            <button
                                key={categoria.id}
                                type="button"
                                class={categoriaActiva === categoria.id ? "chip activa" : "chip"}
                                onClick={() => setCategoriaActiva(categoria.id)}
                            >
                                {categoria.nombre}
                            </button>
                        ))}
                    </nav>
                    <p class="contador solo-escritorio" id="contador">
                        {seReduce && !cargando
                            ? visibles.length + (visibles.length === 1 ? " imagen" : " imágenes")
                            : ""}
                    </p>
                </section>

                {aviso && <p class="aviso-exito">{aviso}</p>}
                <p class={error ? "mensaje mensaje-problema" : "mensaje"} id="mensaje">
                    {mensaje}
                </p>
                {!cargando && <Mosaico imagenes={visibles} onCambio={actualizarImagen} />}
            </main>

            <BarraPestanas activa="galeria" buscarEnEstaPagina={true} />

            <VentanaNotificaciones nuevas={nuevas} onLimpiar={limpiar} />
            <VentanaCuenta />
        </div>
    );
}

export default GaleriaPrincipal;
