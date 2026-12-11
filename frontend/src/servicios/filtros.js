// Funciones de la galería: buscar, filtrar y ordenar las imágenes que ya llegaron de la API

export function cantidadDeFiltros(filtros) {
    let cantidad = 0;
    if (filtros.visibilidad !== "Todas") cantidad++;
    if (filtros.formato !== "Todos") cantidad++;
    if (filtros.autor !== "") cantidad++;
    if (filtros.meGusta) cantidad++;
    if (filtros.guardadas) cantidad++;
    return cantidad;
}

export function pasaLosFiltros(imagen, texto, filtros) {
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

export function ordenar(lista, orden) {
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

export function listaDeAutores(imagenes) {
    const autores = [];
    imagenes.forEach((imagen) => {
        if (!autores.some((autor) => autor.id === imagen.usuario.id)) {
            autores.push(imagen.usuario);
        }
    });
    return autores.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}

export const ORDENES = [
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
