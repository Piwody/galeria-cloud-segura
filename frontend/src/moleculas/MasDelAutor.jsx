// Miniaturas de otras imágenes del mismo autor
function MasDelAutor({ autor, imagenes, ir }) {
    if (imagenes.length === 0) {
        return null;
    }

    return (
        <div className="hidden items-center gap-2.5 md:flex">
            <p className="mr-1 text-xs font-bold text-gris">{"Más de " + autor}</p>
            {imagenes.map((otra) => (
                <button
                    key={otra.id}
                    type="button"
                    title={otra.titulo}
                    onClick={() => ir("detalle", otra.id)}
                    className="cursor-pointer"
                >
                    <img
                        src={otra.url}
                        alt={otra.titulo}
                        className="h-14 w-14 rounded-[10px] object-cover hover:opacity-85"
                    />
                </button>
            ))}
        </div>
    );
}

export default MasDelAutor;
