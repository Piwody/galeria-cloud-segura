import Chip from "../moleculas/Chip";

function FiltroCategorias({ categorias, activa, alElegir, contador }) {
    return (
        <section className="flex items-center justify-between gap-4">
            <nav className="flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-wrap">
                <Chip activo={activa === null} onClick={() => alElegir(null)}>
                    Todas
                </Chip>
                {categorias.map((categoria) => (
                    <Chip key={categoria.id} activo={activa === categoria.id} onClick={() => alElegir(categoria.id)}>
                        {categoria.nombre}
                    </Chip>
                ))}
            </nav>
            <p className="hidden text-xs whitespace-nowrap text-gris md:block">{contador}</p>
        </section>
    );
}

export default FiltroCategorias;
