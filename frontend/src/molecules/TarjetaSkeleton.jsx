import Skeleton from "../atoms/Skeleton";

function TarjetaSkeleton({ altura }) {
    return (
        <div className="tarjeta">
            <Skeleton clase={"tarjeta-imagen " + altura} />
            <div className="tarjeta-info">
                <Skeleton clase="skeleton-titulo" />
                <Skeleton clase="skeleton-linea" />
                <Skeleton clase="skeleton-linea corta" />
                <div className="tarjeta-fila">
                    <Skeleton clase="skeleton-chip" />
                    <Skeleton clase="skeleton-circulo" />
                </div>
            </div>
        </div>
    );
}

export default TarjetaSkeleton;
