import { LuSlidersHorizontal } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import Buscador from "../molecules/Buscador";
import ChipsCategorias from "../molecules/ChipsCategorias";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";
import DesplegableFiltros from "../organism/DesplegableFiltros";
import DesplegableOrden from "../organism/DesplegableOrden";
import EncabezadoPagina from "../organism/EncabezadoPagina";
import Mosaico from "../organism/Mosaico";
import VentanaCuenta from "../organism/VentanaCuenta";
import VentanaNotificaciones from "../organism/VentanaNotificaciones";
import useNotificaciones from "../servicios/useNotificaciones";
import { API_URL, SIN_CONEXION, revisarRespuesta, textoDelError, token } from "../servicios/api";
import { cantidadDeFiltros, listaDeAutores, ordenar, pasaLosFiltros } from "../servicios/filtros";

const FILTROS_VACIOS = {
    visibilidad: "Todas",
    formato: "Todos",
    autor: "",
    meGusta: false,
    guardadas: false,
};

function GaleriaPrincipal() {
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

    useEffect(() => {
        fetch(API_URL + "/categorias", { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (!data.detail) setCategorias(data);
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        let ruta = "/imagenes";
        if (categoriaActiva !== null) {
            ruta = ruta + "?categoria_id=" + categoriaActiva;
        }
        setCargando(true);
        setError("");
        fetch(API_URL + ruta, { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setImagenes([]);
                    setError(textoDelError(data));
                    return;
                }
                setImagenes(data);
            })
            .catch(() => {
                setImagenes([]);
                setError(SIN_CONEXION);
            })
            .finally(() => setCargando(false));
    }, [categoriaActiva]);

    useEffect(() => {
        const nueva = new URLSearchParams(location.search).get("nueva");
        if (nueva) {
            setAviso("Imagen registrada. Ya aparece en la galería.");
            history.replaceState(null, "", location.pathname);
        }
    }, []);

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

    function elegirOrden(clave) {
        setOrden(clave);
        setPanelAbierto(null);
    }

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

    let contador = "";
    if (seReduce && !cargando) {
        contador = visibles.length + (visibles.length === 1 ? " imagen" : " imágenes");
    }

    let mensaje = "";
    if (error) {
        mensaje = error;
    } else if (!cargando && visibles.length === 0) {
        mensaje = seReduce ? "No hay imágenes con esos filtros." : "No hay imágenes para mostrar.";
    }

    return (
        <div className="pagina">
            <BarraLateral activo="galeria" />

            <main className="contenido">
                <EncabezadoPagina sobretitulo="Explorar" titulo="Galería" nuevas={nuevas} base="" />

                <section className="herramientas" ref={herramientas}>
                    <Buscador busqueda={busqueda} setBusqueda={setBusqueda} />
                    <DesplegableFiltros
                        abierto={panelAbierto === "filtros"}
                        alAlternar={() => alternarPanel("filtros")}
                        alCerrar={() => setPanelAbierto(null)}
                        filtros={filtros}
                        alCambiar={(clave, valor) => setFiltros({ ...filtros, [clave]: valor })}
                        alLimpiar={() => setFiltros(FILTROS_VACIOS)}
                        autores={listaDeAutores(imagenes)}
                        resultados={visibles.length}
                        cantidad={cantidad}
                    />
                    <DesplegableOrden
                        abierto={panelAbierto === "orden"}
                        alAlternar={() => alternarPanel("orden")}
                        orden={orden}
                        alElegir={elegirOrden}
                    />
                    <button type="button" className="boton-icono solo-movil" onClick={() => alternarPanel("filtros")}>
                        <LuSlidersHorizontal size={18} color="var(--uide-vino-oscuro)" title="Filtros" />
                    </button>
                </section>

                <ChipsCategorias
                    categorias={categorias}
                    activa={categoriaActiva}
                    alElegir={setCategoriaActiva}
                    contador={contador}
                />

                {aviso && <p className="aviso-exito">{aviso}</p>}
                <p className={error ? "mensaje mensaje-problema" : "mensaje"} id="mensaje">
                    {mensaje}
                </p>
                <Mosaico imagenes={visibles} cargando={cargando} onCambio={actualizarImagen} />
            </main>

            <BarraPestanas activa="galeria" buscarEnEstaPagina={true} />

            <VentanaNotificaciones nuevas={nuevas} onLimpiar={limpiar} />
            <VentanaCuenta />
        </div>
    );
}

export default GaleriaPrincipal;
