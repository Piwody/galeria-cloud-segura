import { LuGlobe, LuLock } from "react-icons/lu";
function VisibilidadImagen({ visibilidad }) {
    return (
        <>
            {visibilidad === "Privada" ? (
                <LuLock className="visibilidad" size={16} color="var(--uide-gris)" title={visibilidad} />
            ) : (
                <LuGlobe className="visibilidad" size={16} color="var(--uide-gris)" title={visibilidad} />
            )}
        </>
    );
}

export default VisibilidadImagen;
