import { useEffect, useState } from "react";
import ChipsCategorias from "../moleculas/ChipsCategorias";
import Encabezado from "../organismos/Encabezado";
import Herramientas from "../organismos/Herramientas";
import Mosaico from "../organismos/Mosaico";
import { SIN_CONEXION, pedir, textoDelError } from "../api";
import { FILTROS_VACIOS, cantidadDeFiltros, ordenar } from "../filtros";

function GaleriaPage({ usuario, ir, aviso, alSalir }) {
    const [imagenes, setImagenes] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoria, setCategoria] = useState(null);
    const [busqueda, setBusqueda] = useState("");
    const [filtros, setFiltros] = useState(FILTROS_VACIOS);
    const [orden, setOrden] = useState("recientes");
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
    ordenar(visibles, orden);

    const hayFiltros = categoria !== null || texto !== "" || cantidadDeFiltros(filtros) > 0;
    const contador = hayFiltros && !cargando ? visibles.length + (visibles.length === 1 ? " imagen" : " imágenes") : "";

    return (
        <>
            <Encabezado sobretitulo="Explorar" titulo="Galería" usuario={usuario} ir={ir} alSalir={alSalir} />

            <Herramientas
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                filtros={filtros}
                setFiltros={setFiltros}
                orden={orden}
                setOrden={setOrden}
                imagenes={imagenes}
                resultados={visibles.length}
            />

            <ChipsCategorias categorias={categorias} activa={categoria} alElegir={setCategoria} contador={contador} />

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
