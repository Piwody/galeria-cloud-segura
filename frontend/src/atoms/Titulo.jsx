// Sobretítulo en mayúsculas y título grande de cada página
function Titulo({ sobretitulo, texto, descripcion }) {
    return (
        <div>
            {sobretitulo && (
                <p className="mb-1 text-[11px] font-bold tracking-[1.3px] text-vino uppercase">{sobretitulo}</p>
            )}
            <h1 className="font-titulo text-3xl leading-tight font-medium md:text-4xl">{texto}</h1>
            {descripcion && <p className="mt-1 hidden text-gris md:block">{descripcion}</p>}
        </div>
    );
}

export default Titulo;
