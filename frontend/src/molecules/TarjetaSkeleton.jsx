import Skeleton from "../atoms/Skeleton";

function TarjetaSkeleton({ altura }) {
    return (
        <div class="tarjeta">
            <Skeleton clase={"tarjeta-imagen " + altura} />
            <div class="tarjeta-info">
                <Skeleton clase="skeleton-titulo" />
                <Skeleton clase="skeleton-linea" />
                <Skeleton clase="skeleton-linea corta" />
                <div class="tarjeta-fila">
                    <Skeleton clase="skeleton-chip" />
                    <Skeleton clase="skeleton-circulo" />
                </div>
            </div>
        </div>
    );
}

export default TarjetaSkeleton;
