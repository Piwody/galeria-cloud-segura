// Ayudas de la galería: ordenar, autores y cuántos filtros hay activos

export const ORDENES = [
    { clave: "recientes", texto: "Más recientes" },
    { clave: "antiguas", texto: "Más antiguas" },
    { clave: "gustadas", texto: "Más me gusta" },
    { clave: "vistas", texto: "Más vistas" },
    { clave: "titulo", texto: "Título (A–Z)" },
];

export function ordenar(lista, orden) {
    return lista.sort((a, b) => {
        if (orden === "antiguas") return a.fecha_registro.localeCompare(b.fecha_registro);
        if (orden === "gustadas") return b.me_gusta - a.me_gusta;
        if (orden === "vistas") return b.vistas - a.vistas;
        if (orden === "titulo") return a.titulo.localeCompare(b.titulo, "es");
        return b.fecha_registro.localeCompare(a.fecha_registro);
    });
}

export function listaDeAutores(imagenes) {
    const autores = [];
    imagenes.forEach((imagen) => {
        if (!autores.some((autor) => autor.id === imagen.usuario.id)) {
            autores.push(imagen.usuario);
        }
    });
    return autores;
}

export function cantidadDeFiltros(filtros) {
    let cantidad = 0;
    if (filtros.visibilidad !== "Todas") cantidad++;
    if (filtros.formato !== "Todos") cantidad++;
    if (filtros.autor !== "") cantidad++;
    if (filtros.meGusta) cantidad++;
    if (filtros.guardadas) cantidad++;
    return cantidad;
}

export const FILTROS_VACIOS = { visibilidad: "Todas", formato: "Todos", autor: "", meGusta: false, guardadas: false };
