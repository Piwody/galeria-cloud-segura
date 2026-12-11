import { LuBan, LuCheck, LuShieldCheck, LuUsers } from "react-icons/lu";
import TarjetaResumen from "../molecules/TarjetaResumen";

function TarjetasResumen({ usuarios }) {
    const activos = usuarios.filter((u) => u.estado === "Activo").length;
    const suspendidos = usuarios.filter((u) => u.estado === "Suspendido").length;
    const administradores = usuarios.filter((u) => u.rol === "Administrador").length;

    return (
        <section className="resumen solo-escritorio">
            <TarjetaResumen icono={LuUsers} color="var(--uide-vino)" numero={usuarios.length} texto="Total de usuarios" />
            <TarjetaResumen icono={LuCheck} color="var(--uide-vino)" numero={activos} texto="Activos" />
            <TarjetaResumen
                icono={LuShieldCheck}
                color="var(--uide-vino-oscuro)"
                numero={administradores}
                texto="Administradores"
            />
            <TarjetaResumen
                icono={LuBan}
                color="var(--uide-azul)"
                numero={suspendidos}
                texto="Suspendidos"
                vino={true}
            />
        </section>
    );
}

export default TarjetasResumen;
