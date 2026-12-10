import { FaCircle } from "react-icons/fa";
function CategoriaImagen({ categoria }) {
    return (
        <span className="insignia insignia-crema">
            <FaCircle size={6} color="var(--uide-vino-oscuro)" />
            <span className="categoria">{categoria}</span>
        </span>
    );
}

export default CategoriaImagen;
