function claseRol(rol) {
    if (rol === "Administrador") return "insignia-verde";
    if (rol === "Editor") return "insignia-crema";
    return "insignia-gris";
}

function InsigniaRol({ rol }) {
    return <span className={"insignia rol " + claseRol(rol)}>{rol}</span>;
}

export default InsigniaRol;
