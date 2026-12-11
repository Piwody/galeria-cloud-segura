import { useEffect, useState } from "react";
import Buscador from "../moleculas/Buscador";
import Encabezado from "../organismos/Encabezado";
import FiltroCategorias from "../organismos/FiltroCategorias";
import Mosaico from "../organismos/Mosaico";
import PanelFiltros from "../organismos/PanelFiltros";
import { SIN_CONEXION, pedir, textoDelError } from "../api";

const FILTROS_VACIOS = { visibilidad: "Todas", formato: "Todos", autor: "", meGusta: false, guardadas: false };

function GaleriaPage({ usuario, ir, aviso, alSalir }) {
    const [imagenes, setImagenes] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoria, setCategoria] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [filtros, setFiltros] = useState(FILTROS_VACIOS);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        pedir("/imagenes")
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

        pedir("/categorias")
            .then((res) => res.json())
            .then((data) => {
                if (!data.detail) setCategorias(data);
            })
            .catch(() => {});
    }, []);

    function actualizarImagen(cambiada) {
        setImagenes(imagenes.map((imagen) => (imagen.id === cambiada.id ? cambiada : imagen)));
    }

    const texto = busqueda.toLowerCase().trim();
    const visibles = imagenes.filter((imagen) => {
        const datos =
            imagen.titulo + " " + imagen.descripcion + " " + imagen.usuario.nombre + " " + imagen.categoria.nombre;
        const coincideTexto = datos.toLowerCase().includes(texto);
        const coincideCategoria = categoria === null || imagen.categoria.id === categoria;
        const coincideVisibilidad = filtros.visibilidad === "Todas" || imagen.visibilidad === filtros.visibilidad;
        const coincideFormato = filtros.formato === "Todos" || imagen.formato === filtros.formato;
        const coincideAutor = filtros.autor === "" || String(imagen.usuario.id) === filtros.autor;
        const coincideMarcas = (!filtros.meGusta || imagen.le_gusta) && (!filtros.guardadas || imagen.guardada);
        return (
            coincideTexto &&
            coincideCategoria &&
            coincideVisibilidad &&
            coincideFormato &&
            coincideAutor &&
            coincideMarcas
        );
    });

    let cantidad = 0;
    if (filtros.visibilidad !== "Todas") cantidad++;
    if (filtros.formato !== "Todos") cantidad++;
    if (filtros.autor !== "") cantidad++;
    if (filtros.meGusta) cantidad++;
    if (filtros.guardadas) cantidad++;

    const hayFiltros = categoria !== null || texto !== "" || cantidad > 0;
    const contador = hayFiltros && !cargando ? visibles.length + (visibles.length === 1 ? " imagen" : " imágenes") : "";

    return (
        <>
            <Encabezado sobretitulo="Explorar" titulo="Galería" usuario={usuario} ir={ir} alSalir={alSalir} />

            <section className="flex gap-3">
                <Buscador
                    valor={busqueda}
                    alCambiar={setBusqueda}
                    placeholder="Buscar por título, descripción, autor o categoría…"
                />
                <PanelFiltros
                    filtros={filtros}
                    setFiltros={setFiltros}
                    alLimpiar={() => setFiltros(FILTROS_VACIOS)}
                    cantidad={cantidad}
                    imagenes={imagenes}
                    resultados={visibles.length}
                />
            </section>

            <FiltroCategorias categorias={categorias} activa={categoria} alElegir={setCategoria} contador={contador} />

            {aviso && <p className="rounded-xl bg-green-50 px-3.5 py-2.5 text-green-800">{aviso}</p>}
            {error && <p className="text-red-700">{error}</p>}
            {!error && !cargando && visibles.length === 0 && (
                <p className="text-gris">
                    {hayFiltros ? "No hay imágenes con esos filtros." : "No hay imágenes para mostrar."}
                </p>
            )}

            <Mosaico imagenes={visibles} cargando={cargando} ir={ir} alCambiar={actualizarImagen} />
        </>
    );
}

export default GaleriaPage;
