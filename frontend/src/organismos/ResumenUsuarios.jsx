import { LuBan, LuCheck, LuShieldCheck, LuUsers } from "react-icons/lu";
import TarjetaResumen from "../moleculas/TarjetaResumen";

function ResumenUsuarios({ usuarios }) {
    const activos = usuarios.filter((u) => u.estado === "Activo").length;
    const administradores = usuarios.filter((u) => u.rol === "Administrador").length;
    const suspendidos = usuarios.filter((u) => u.estado === "Suspendido").length;

    return (
        <section className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
            <TarjetaResumen icono={LuUsers} numero={usuarios.length} texto="Total de usuarios" />
            <TarjetaResumen icono={LuCheck} numero={activos} texto="Activos" />
            <TarjetaResumen icono={LuShieldCheck} numero={administradores} texto="Administradores" />
            <TarjetaResumen icono={LuBan} numero={suspendidos} texto="Suspendidos" azul />
        </section>
    );
}

export default ResumenUsuarios;
