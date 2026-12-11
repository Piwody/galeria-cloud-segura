function ChipsCategorias({ categorias, activa, alElegir, contador }) {
    return (
        <section className="categorias">
            <nav className="chips" id="chips">
                <button type="button" className={activa === null ? "chip activa" : "chip"} onClick={() => alElegir(null)}>
                    Todas
                </button>
                {categorias.map((categoria) => (
                    <button
                        key={categoria.id}
                        type="button"
                        className={activa === categoria.id ? "chip activa" : "chip"}
                        onClick={() => alElegir(categoria.id)}
                    >
                        {categoria.nombre}
                    </button>
                ))}
            </nav>
            <p className="contador solo-escritorio" id="contador">
                {contador}
            </p>
        </section>
    );
}

export default ChipsCategorias;
