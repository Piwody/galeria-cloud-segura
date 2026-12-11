const COLORES = {
    dorado: "bg-dorado-claro text-texto",
    vino: "bg-vino/10 text-vino",
    gris: "bg-black/5 text-gris",
    azul: "bg-azul-claro text-azul",
};

// Etiqueta redonda (categoría, rol, estado); punto agrega el circulito de color
function Insignia({ color, punto, children }) {
    return (
        <span
            className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold " + COLORES[color]}
        >
            {punto && <span className="h-1.5 w-1.5 rounded-full bg-current"></span>}
            {children}
        </span>
    );
}

export default Insignia;
