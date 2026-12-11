// Tarjeta con un número grande (total de usuarios, activos, etc.)
function TarjetaResumen({ icono, numero, texto, azul }) {
    const Icono = icono;
    return (
        <div className="flex items-center gap-3.5 rounded-[20px] border border-linea bg-white p-5">
            <span
                className={
                    "flex h-11 w-11 items-center justify-center rounded-xl " +
                    (azul ? "bg-azul-claro text-azul" : "bg-dorado-claro text-vino-oscuro")
                }
            >
                <Icono size={20} />
            </span>
            <div>
                <p className="font-titulo text-[28px] leading-none">{numero}</p>
                <p className="mt-1 text-xs text-gris">{texto}</p>
            </div>
        </div>
    );
}

export default TarjetaResumen;
