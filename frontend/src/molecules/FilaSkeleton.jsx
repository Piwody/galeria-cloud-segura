import Skeleton from "../atoms/Skeleton";

// Fila de la tabla de usuarios mientras llegan los datos de la API
function FilaSkeleton() {
    return (
        <tr>
            <td>
                <div className="persona">
                    <Skeleton clase="h-10 w-10 shrink-0 rounded-full!" />
                    <div className="w-full">
                        <Skeleton clase="skeleton-titulo" />
                        <Skeleton clase="skeleton-linea corta" />
                    </div>
                </div>
            </td>
            <td>
                <Skeleton clase="skeleton-chip" />
            </td>
            <td>
                <Skeleton clase="skeleton-chip" />
            </td>
            <td>
                <Skeleton clase="h-4 w-8" />
            </td>
            <td>
                <div className="acciones">
                    <Skeleton clase="h-9 w-9" />
                    <Skeleton clase="h-9 w-9" />
                    <Skeleton clase="h-9 w-9" />
                </div>
            </td>
        </tr>
    );
}

export default FilaSkeleton;
