import BarraLateral from "../organism/BarraLateral.jsx";
import BarraPestanas from "../organism/BarraPestanas.jsx";

const RESUMEN = [
    {
        numero: 3,
        texto: "Administradores",
        icono: "img/escudo.svg",
        vino: false,
    },
    {
        numero: 41,
        texto: "Cuentas activas",
        icono: "img/check.svg",
        vino: false,
    },
    {
        numero: 2,
        texto: "Cuentas suspendidas",
        icono: "img/bloquear-vino.svg",
        vino: true,
    },
];

// true = el rol puede hacerlo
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
    // En el celular los roles se muestran del más básico al más completo
    const rolesMovil = ROLES.slice().reverse();

    return (
        <div class="pagina">
            <BarraLateral activo="seguridad" />

            <main class="contenido">
                <header class="encabezado">
                    <div>
                        <p class="sobretitulo solo-movil">Administración</p>
                        <h1 class="titulo">Seguridad</h1>
                        <p class="descripcion solo-escritorio">
                            Revisa los roles de la plataforma y la actividad reciente.
                        </p>
                    </div>
                </header>

                <section class="resumen solo-escritorio">
                    {RESUMEN.map((dato) => (
                        <div class="tarjeta" key={dato.texto}>
                            <span class={dato.vino ? "tarjeta-icono tarjeta-icono-vino" : "tarjeta-icono"}>
                                <img src={dato.icono} alt="" width="20" height="20" />
                            </span>
                            <div>
                                <p class="tarjeta-numero">{dato.numero}</p>
                                <p class="tarjeta-texto">{dato.texto}</p>
                            </div>
                        </div>
                    ))}
                </section>

                <section class="tabla solo-escritorio">
                    <h2 class="tabla-titulo">Roles y permisos</h2>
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
                                        <span class={"insignia " + fila.insignia}>{fila.rol}</span>
                                    </td>
                                    {fila.permisos.map((permitido, numero) =>
                                        permitido ? (
                                            <td key={numero}>
                                                <img src="img/check-fila.svg" alt="Sí" width="18" height="18" />
                                            </td>
                                        ) : (
                                            <td key={numero} class="acceso">
                                                —
                                            </td>
                                        ),
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section class="tabla solo-escritorio">
                    <h2 class="tabla-titulo">Actividad reciente</h2>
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
                                        <div class="persona">
                                            <span class={"avatar " + registro.color}>{registro.iniciales}</span>
                                            <p class="persona-nombre">{registro.nombre}</p>
                                        </div>
                                    </td>
                                    <td>{registro.accion}</td>
                                    <td class="acceso">{registro.fecha}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <section class="lista solo-movil">
                    <h2 class="sobretitulo">Roles y permisos</h2>
                    {rolesMovil.map((fila) => (
                        <div class="usuario" key={fila.rol}>
                            <div class="usuario-datos">
                                <span class={"insignia " + fila.insignia}>{fila.rol}</span>
                                <p class="persona-correo">{fila.resumen}</p>
                            </div>
                        </div>
                    ))}

                    <h2 class="sobretitulo">Actividad reciente</h2>
                    {ACTIVIDAD.map((registro) => (
                        <div class="usuario" key={registro.nombre}>
                            <span class={"avatar " + registro.color}>{registro.iniciales}</span>
                            <div class="usuario-datos">
                                <p class="persona-nombre">{registro.nombre}</p>
                                <p class="persona-correo">{registro.accion + " · " + registro.fecha}</p>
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
