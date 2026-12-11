// Etiqueta + caja de texto (con un ícono opcional a la izquierda)
function CampoTexto({
    id,
    etiqueta,
    icono,
    tipo = "text",
    placeholder,
    valor,
    alCambiar,
    maxLength,
    minLength,
    required,
    pattern,
    title,
    autoComplete,
    children,
}) {
    const Icono = icono;
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-[13px] font-bold">
                {etiqueta}
            </label>
            <div className="relative">
                {icono && <Icono size={18} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gris" />}
                <input
                    id={id}
                    type={tipo}
                    placeholder={placeholder}
                    value={valor}
                    onChange={(e) => alCambiar(e.target.value)}
                    className={
                        "h-12 w-full rounded-xl border border-linea bg-white pr-3.5 outline-none placeholder:text-gris focus:border-2 focus:border-dorado " +
                        (icono ? "pl-10" : "pl-3.5")
                    }
                    maxLength={maxLength}
                    minLength={minLength}
                    required={required}
                    pattern={pattern}
                    title={title}
                    autoComplete={autoComplete}
                />
            </div>
            {children}
        </div>
    );
}

export default CampoTexto;
