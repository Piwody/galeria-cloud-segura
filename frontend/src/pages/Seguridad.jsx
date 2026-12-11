import { LuBan, LuCheck, LuShieldCheck } from "react-icons/lu";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";
import ListaSeguridadMovil from "../organism/ListaSeguridadMovil";
import TablaActividad from "../organism/TablaActividad";
import TablaRoles from "../organism/TablaRoles";
import TarjetaResumen from "../molecules/TarjetaResumen";

const RESUMEN = [
    {
        numero: 3,
        texto: "Administradores",
        icono: LuShieldCheck,
        color: "var(--uide-vino-oscuro)",
        vino: false,
    },
    {
        numero: 41,
        texto: "Cuentas activas",
        icono: LuCheck,
        color: "var(--uide-vino)",
        vino: false,
    },
    {
        numero: 2,
        texto: "Cuentas suspendidas",
        icono: LuBan,
        color: "var(--uide-azul)",
        vino: true,
    },
];

const ROLES = [
    {
        rol: "Administrador",
        insignia: "insignia-verde",
        permisos: [true, true, true, true],
        resumen: "Además, eliminar cualquier imagen y gestionar usuarios",
    },
    {
        rol: "Editor",
        insignia: "insignia-crema",
        permisos: [true, true, false, false],
        resumen: "Además, editar sus propias imágenes",
    },
    {
        rol: "Usuario",
        insignia: "insignia-gris",
        permisos: [true, false, false, false],
        resumen: "Ver, descargar y guardar",
    },
];

const ACTIVIDAD = [
    {
        iniciales: "MC",
        color: "avatar-verde",
        nombre: "Mateo Cantos",
        accion: "Inició sesión",
        fecha: "Hoy, 10:24",
    },
    {
        iniciales: "PC",
        color: "avatar-verde-oscuro",
        nombre: "Pedro Carranza",
        accion: "Inició sesión",
        fecha: "Hoy, 09:10",
    },
    {
        iniciales: "GT",
        color: "avatar-vino",
        nombre: "Gabriel Terán",
        accion: "Inició sesión",
        fecha: "Ayer, 21:47",
    },
    {
        iniciales: "AV",
        color: "avatar-verde",
        nombre: "Andrés Vega",
        accion: "Cuenta suspendida",
        fecha: "14/09/2026",
    },
];

function Seguridad() {
    return (
        <div className="pagina">
            <BarraLateral activo="seguridad" />

            <main className="contenido">
                <header className="encabezado">
                    <div>
                        <p className="sobretitulo solo-movil">Administración</p>
                        <h1 className="titulo">Seguridad</h1>
                        <p className="descripcion solo-escritorio">
                            Revisa los roles de la plataforma y la actividad reciente.
                        </p>
                    </div>
                </header>

                <section className="resumen solo-escritorio">
                    {RESUMEN.map((dato) => (
                        <TarjetaResumen
                            key={dato.texto}
                            icono={dato.icono}
                            color={dato.color}
                            numero={dato.numero}
                            texto={dato.texto}
                            vino={dato.vino}
                        />
                    ))}
                </section>

                <TablaRoles roles={ROLES} />
                <TablaActividad actividad={ACTIVIDAD} />
                <ListaSeguridadMovil roles={ROLES} actividad={ACTIVIDAD} />
            </main>

            <BarraPestanas activa="" buscarEnEstaPagina={false} />
        </div>
    );
}

export default Seguridad;
