// Bloque gris que parpadea mientras llegan los datos de la API
function Skeleton({ clase }) {
    return <div className={"animate-pulse rounded-lg bg-linea " + clase}></div>;
}

export default Skeleton;
