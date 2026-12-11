function CampoConIcono({ id, etiqueta, icono, tipo, placeholder, maxLength, autoComplete, ayuda, valor, alCambiar, children }) {
    const Icono = icono;
    return (
        <div className="campo">
            <label htmlFor={id}>{etiqueta}</label>
            <div className="entrada">
                <Icono size={18} color="var(--uide-gris)" />
                <input
                    type={tipo}
                    id={id}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    aria-describedby={ayuda}
                    value={valor}
                    onChange={(e) => alCambiar(e.target.value)}
                />
            </div>
            {children}
        </div>
    );
}

export default CampoConIcono;
