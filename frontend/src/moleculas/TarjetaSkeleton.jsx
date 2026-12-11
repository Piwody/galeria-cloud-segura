import Skeleton from "../atoms/Skeleton";

function TarjetaSkeleton({ altura }) {
    return (
        <div className="mb-3.5 break-inside-avoid overflow-hidden rounded-2xl border border-linea bg-white md:mb-5">
            <Skeleton clase={"rounded-none " + altura} />
            <div className="flex flex-col gap-2 p-3.5">
                <Skeleton clase="h-3.5 w-3/4" />
                <Skeleton clase="h-2.5 w-full" />
                <Skeleton clase="h-2.5 w-3/5" />
                <div className="flex items-center justify-between">
                    <Skeleton clase="h-5 w-24 rounded-full" />
                    <Skeleton clase="h-4 w-4 rounded-full" />
                </div>
            </div>
        </div>
    );
}

export default TarjetaSkeleton;
