import { colorAvatar, iniciales } from "../servicios/api";

function Avatar({ usuario, clase }) {
    let clases = "avatar " + colorAvatar(usuario.id);
    if (clase) {
        clases = clases + " " + clase;
    }

    return <span className={clases}>{iniciales(usuario.nombre)}</span>;
}

export default Avatar;
