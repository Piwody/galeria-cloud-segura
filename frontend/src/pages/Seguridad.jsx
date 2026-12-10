import { LuBan, LuCheck, LuShieldCheck } from "react-icons/lu";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";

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
    const rolesMovil = ROLES.slice().reverse();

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
                        <div className="tarjeta" key={dato.texto}>
                            <span className={dato.vino ? "tarjeta-icono tarjeta-icono-vino" : "tarjeta-icono"}>
                                <dato.icono size={20} color={dato.color} />
                            </span>
                            <div>
                                <p className="tarjeta-numero">{dato.numero}</p>
                                <p className="tarjeta-texto">{dato.texto}</p>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="tabla solo-escritorio">
                    <h2 className="tabla-titulo">Roles y permisos</h2>
                    <table>
                        <tbody>
                            <tr>
                                <th>Rol</th>
                                <th>Ver, descargar y guardar</th>
                                <th>Editar sus imágenes</th>
                                <th>Eliminar cualquier imagen</th>
                                <th>Gestionar usuarios</th>
                            </tr>
                            {ROLES.map((fila) => (
                                <tr key={fila.rol}>
                                    <td>
                                        <span className={"insignia " + fila.insignia}>{fila.rol}</span>
                                    </td>
                                    {fila.permisos.map((permitido, numero) =>
                                        permitido ? (
                                            <td key={numero}>
                                                <LuCheck size={18} color="var(--uide-vino-oscuro)" title="Sí" />
                                            </td>
                                        ) : (
                                            <td key={numero} className="acceso">
                                                —
                                            </td>
                                        ),
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section className="tabla solo-escritorio">
                    <h2 className="tabla-titulo">Actividad reciente</h2>
                    <table>
                        <tbody>
                            <tr>
                                <th>Usuario</th>
                                <th>Acción</th>
                                <th>Fecha</th>
                            </tr>
                            {ACTIVIDAD.map((registro) => (
                                <tr key={registro.nombre}>
                                    <td>
                                        <div className="persona">
                                            <span className={"avatar " + registro.color}>{registro.iniciales}</span>
                                            <p className="persona-nombre">{registro.nombre}</p>
                                        </div>
                                    </td>
                                    <td>{registro.accion}</td>
                                    <td className="acceso">{registro.fecha}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section className="lista solo-movil">
                    <h2 className="sobretitulo">Roles y permisos</h2>
                    {rolesMovil.map((fila) => (
                        <div className="usuario" key={fila.rol}>
                            <div className="usuario-datos">
                                <span className={"insignia " + fila.insignia}>{fila.rol}</span>
                                <p className="persona-correo">{fila.resumen}</p>
                            </div>
                        </div>
                    ))}

                    <h2 className="sobretitulo">Actividad reciente</h2>
                    {ACTIVIDAD.map((registro) => (
                        <div className="usuario" key={registro.nombre}>
                            <span className={"avatar " + registro.color}>{registro.iniciales}</span>
                            <div className="usuario-datos">
                                <p className="persona-nombre">{registro.nombre}</p>
                                <p className="persona-correo">{registro.accion + " · " + registro.fecha}</p>
                            </div>
                        </div>
                    ))}
                </section>
            </main>

            <BarraPestanas activa="" buscarEnEstaPagina={false} />
        </div>
    );
}

export default Seguridad;
