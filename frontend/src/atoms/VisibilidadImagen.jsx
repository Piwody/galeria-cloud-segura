import { LuGlobe, LuLock } from "react-icons/lu";
function VisibilidadImagen({ visibilidad }) {
    return (
        <>
            {visibilidad === "Privada" ? (
                <LuLock class="visibilidad" size={16} color="#5E6F6B" title={visibilidad} />
            ) : (
                <LuGlobe class="visibilidad" size={16} color="#5E6F6B" title={visibilidad} />
            )}
        </>
    );
}

export default VisibilidadImagen;
