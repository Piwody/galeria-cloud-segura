import { colorAvatar, iniciales } from "../servicios/api.js";

// Círculo con las iniciales del usuario. El color depende de su id.
function Avatar({ usuario, clase }) {
    let clases = "avatar " + colorAvatar(usuario.id);
    if (clase) {
        clases = clases + " " + clase;
    }

    return <span class={clases}>{iniciales(usuario.nombre)}</span>;
}

export default Avatar;
