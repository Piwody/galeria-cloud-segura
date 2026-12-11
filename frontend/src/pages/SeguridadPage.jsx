import { useEffect, useState } from "react";
import { LuBan, LuCheck, LuShieldCheck } from "react-icons/lu";
import Titulo from "../atoms/Titulo";
import TarjetaResumen from "../moleculas/TarjetaResumen";
import TablaActividad from "../organismos/TablaActividad";
import TablaRoles from "../organismos/TablaRoles";
import { SIN_CONEXION, pedir, textoDelError } from "../api";

// Solo para el administrador: resumen de cuentas, permisos por rol y registro de auditoría
function SeguridadPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [actividad, setActividad] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        pedir("/usuarios")
            .then((res) => res.json())
            .then((data) => {
                if (!data.detail) setUsuarios(data);
            })
            .catch(() => {});

        pedir("/auditoria?limite=8")
            .then((res) => res.json())
            .then((data) => (data.detail ? setError(textoDelError(data)) : setActividad(data)))
            .catch(() => setError(SIN_CONEXION))
            .finally(() => setCargando(false));
    }, []);

    const administradores = usuarios.filter((u) => u.rol === "Administrador").length;
    const activos = usuarios.filter((u) => u.estado === "Activo").length;
    const suspendidos = usuarios.filter((u) => u.estado === "Suspendido").length;

    return (
        <>
            <Titulo
                sobretitulo="Administración"
                texto="Seguridad"
                descripcion="Revisa los roles de la plataforma y la actividad reciente."
            />
            <section className="hidden gap-4 md:grid md:grid-cols-3">
                <TarjetaResumen icono={LuShieldCheck} numero={administradores} texto="Administradores" />
                <TarjetaResumen icono={LuCheck} numero={activos} texto="Cuentas activas" />
                <TarjetaResumen icono={LuBan} numero={suspendidos} texto="Cuentas suspendidas" azul />
            </section>
            <TablaRoles />
            {error && <p className="text-red-700">{error}</p>}
            <TablaActividad actividad={actividad} usuarios={usuarios} cargando={cargando} />
        </>
    );
}

export default SeguridadPage;
