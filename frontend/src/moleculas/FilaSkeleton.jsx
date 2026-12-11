import Skeleton from "../atoms/Skeleton";

// Fila gris de la tabla de usuarios mientras carga
function FilaSkeleton() {
    return (
        <tr className="border-t border-linea">
            <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                    <Skeleton clase="h-10 w-10 rounded-full" />
                    <div className="flex flex-col gap-2">
                        <Skeleton clase="h-3 w-32" />
                        <Skeleton clase="h-2.5 w-44" />
                    </div>
                </div>
            </td>
            <td className="px-5">
                <Skeleton clase="h-6 w-24 rounded-full" />
            </td>
            <td className="px-5">
                <Skeleton clase="h-6 w-20 rounded-full" />
            </td>
            <td className="px-5">
                <Skeleton clase="h-3 w-8" />
            </td>
            <td className="px-5">
                <div className="flex gap-2">
                    <Skeleton clase="h-9 w-9" />
                    <Skeleton clase="h-9 w-9" />
                    <Skeleton clase="h-9 w-9" />
                </div>
            </td>
        </tr>
    );
}

export default FilaSkeleton;
