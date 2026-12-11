import { FaCircle } from "react-icons/fa";

function claseEstado(estado) {
    if (estado === "Activo") return "insignia-verde";
    if (estado === "Suspendido") return "insignia-vino";
    return "insignia-gris";
}

function colorEstado(estado) {
    if (estado === "Activo") return "var(--uide-vino)";
    if (estado === "Suspendido") return "var(--uide-azul)";
    return "var(--uide-gris)";
}

function InsigniaEstado({ estado }) {
    return (
        <span className={"insignia estado " + claseEstado(estado)}>
            <FaCircle size={6} color={colorEstado(estado)} />
            <span className="estado-texto">{estado}</span>
        </span>
    );
}

export default InsigniaEstado;
