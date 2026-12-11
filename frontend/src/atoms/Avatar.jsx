import { iniciales } from "../api";

const COLORES = ["bg-vino", "bg-vino-oscuro", "bg-azul"];

// tamano: clases de alto, ancho y letra (por defecto 40 px)
function Avatar({ usuario, tamano = "h-10 w-10" }) {
    return (
        <span
            className={
                "flex shrink-0 items-center justify-center rounded-full font-bold text-dorado-claro " +
                COLORES[usuario.id % 3] +
                " " +
                tamano
            }
        >
            {iniciales(usuario.nombre)}
        </span>
    );
}

export default Avatar;
