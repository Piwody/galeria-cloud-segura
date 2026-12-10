import { FaCircle } from "react-icons/fa";
function CategoriaImagen({ categoria }) {
    return (
        <span class="insignia insignia-crema">
            <FaCircle size={6} color="#013E37" />
            <span class="categoria">{categoria}</span>
        </span>
    );
}

export default CategoriaImagen;
