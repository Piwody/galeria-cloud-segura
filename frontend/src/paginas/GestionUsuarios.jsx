import { useEffect, useState } from "react";
import Avatar from "../atoms/Avatar.jsx";
import Ventana from "../molecules/Ventana.jsx";
import BarraLateral from "../organism/BarraLateral.jsx";
import BarraPestanas from "../organism/BarraPestanas.jsx";
import { cerrarVentana, llamarApi } from "../servicios/api.js";

const NUEVO_VACIO = {
    nombre: "",
    usuario: "",
    correo: "",
    contrasena: "",
    rol: "Usuario",
};

const PATRON_CONTRASENA = "(?=.*[A-ZÁÉÍÓÚÜÑ])(?=.*[0-9]).{12,}";

function claseRol(rol) {
    if (rol === "Administrador") return "insignia-verde";
    if (rol === "Editor") return "insignia-crema";
    return "insignia-gris";
}

function claseEstado(estado) {
    if (estado === "Activo") return "insignia-verde";
    if (estado === "Suspendido") return "insignia-vino";
    return "insignia-gris";
}

function puntoEstado(estado) {
    if (estado === "Activo") return "img/punto-verde.svg";
    if (estado === "Suspendido") return "img/punto-vino.svg";
    return "img/punto-gris.svg";
}

function InsigniaEstado({ estado }) {
    return (
        <span class={"insignia estado " + claseEstado(estado)}>
            <img src={puntoEstado(estado)} alt="" width="6" height="6" />
            <span class="estado-texto">{estado}</span>
        </span>
    );
}

function GestionUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtroRol, setFiltroRol] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("");
    const [elegido, setElegido] = useState(null);
    const [nuevo, setNuevo] = useState(NUEVO_VACIO);
    const [editar, setEditar] = useState({ ...NUEVO_VACIO, estado: "Activo" });
    const [avisos, setAvisos] = useState({
        nuevo: "",
        editar: "",
        estado: "",
        eliminar: "",
    });

    function cargarUsuarios() {
        llamarApi(
            "GET",
            "/usuarios",
            null,
            (lista) => {
                setUsuarios(lista);
                setError("");
                setCargando(false);
            },
            (texto) => {
                setError(texto);
                setCargando(false);
            },
        );
    }

    useEffect(() => {
        cargarUsuarios();
    }, []);

    function avisar(ventana, texto) {
        setAvisos({ ...avisos, [ventana]: texto });
    }

    function cerrarYRecargar() {
        cerrarVentana();
        cargarUsuarios();
    }

    function elegir(usuario) {
        setElegido(usuario);
        setEditar({
            nombre: usuario.nombre,
            correo: usuario.correo,
            contrasena: "",
            rol: usuario.rol,
            estado: usuario.estado,
        });
        setAvisos({ nuevo: "", editar: "", estado: "", eliminar: "" });
    }

    function crearUsuario(evento) {
        evento.preventDefault();
        if (!evento.target.checkValidity()) {
            evento.target.reportValidity();
            return;
        }
        llamarApi(
            "POST",
            "/usuarios",
            nuevo,
            () => {
                setNuevo(NUEVO_VACIO);
                avisar("nuevo", "");
                cerrarYRecargar();
            },
            (texto) => avisar("nuevo", texto),
        );
    }

    function guardarCambios(evento) {
        evento.preventDefault();
        if (!evento.target.checkValidity()) {
            evento.target.reportValidity();
            return;
        }
        const cambios = {
            nombre: editar.nombre,
            correo: editar.correo,
            rol: editar.rol,
            estado: editar.estado,
        };
        if (editar.contrasena !== "") {
            cambios.contrasena = editar.contrasena;
        }
        llamarApi("PUT", "/usuarios/" + elegido.id, cambios, cerrarYRecargar, (texto) => avisar("editar", texto));
    }

    function cambiarEstado() {
        const nuevoEstado = elegido.estado === "Suspendido" ? "Activo" : "Suspendido";
        llamarApi("PUT", "/usuarios/" + elegido.id, { estado: nuevoEstado }, cerrarYRecargar, (texto) =>
            avisar("estado", texto),
        );
    }

    function eliminarUsuario() {
        llamarApi("DELETE", "/usuarios/" + elegido.id, null, cerrarYRecargar, (texto) => avisar("eliminar", texto));
    }

    function exportar() {
        let csv = "Nombre,Correo,Rol,Estado,Imágenes\n";
        usuarios.forEach((u) => {
            csv = csv + u.nombre + "," + u.correo + "," + u.rol + "," + u.estado + "," + u.total_imagenes + "\n";
        });
        const enlace = document.createElement("a");
        enlace.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
        enlace.download = "usuarios.csv";
        enlace.click();
    }

    const texto = busqueda.toLowerCase();
    const visibles = usuarios.filter((usuario) => {
        const datos = (usuario.nombre + " " + usuario.usuario + " " + usuario.correo).toLowerCase();
        if (!datos.includes(texto)) return false;
        if (filtroRol && usuario.rol !== filtroRol) return false;
        if (filtroEstado && usuario.estado !== filtroEstado) return false;
        return true;
    });
    const activos = usuarios.filter((u) => u.estado === "Activo").length;
    const suspendidos = usuarios.filter((u) => u.estado === "Suspendido").length;
    const administradores = usuarios.filter((u) => u.rol === "Administrador").length;
    const suspendido = elegido !== null && elegido.estado === "Suspendido";

    let mostrando = "Mostrando " + visibles.length + " de " + usuarios.length + " usuarios";
    let avisoMovil = visibles.length === 0 ? "No hay usuarios para mostrar." : "";
    if (cargando) {
        mostrando = "Cargando usuarios…";
        avisoMovil = "Cargando usuarios…";
    } else if (error) {
        mostrando = error;
        avisoMovil = error;
    }

    return (
        <>
            <div class="pagina">
                <BarraLateral activo="usuarios" />

                <main class="contenido">
                    <header class="encabezado">
                        <div>
                            <p class="sobretitulo solo-movil">Administración</p>
                            <h1 class="titulo">
                                <span class="solo-escritorio">Gestión de usuarios</span>
                                <span class="solo-movil">Usuarios</span>
                            </h1>
                            <p class="descripcion solo-escritorio">
                                Administra cuentas, roles y estados de acceso a la plataforma.
                            </p>
                        </div>
                        <div class="encabezado-botones">
                            <button
                                type="button"
                                class="boton boton-blanco solo-escritorio"
                                id="exportar"
                                onClick={exportar}
                            >
                                <img src="img/descargar.svg" alt="" width="18" height="18" />
                                Exportar
                            </button>
                            <a href="#nuevo" class="boton boton-verde">
                                <img src="img/mas.svg" alt="" width="18" height="18" />
                                <span>
                                    Nuevo<span class="solo-escritorio"> usuario</span>
                                </span>
                            </a>
                        </div>
                    </header>

                    <section class="resumen solo-escritorio">
                        <div class="tarjeta">
                            <span class="tarjeta-icono">
                                <img src="img/usuarios-tarjeta.svg" alt="" width="20" height="20" />
                            </span>
                            <div>
                                <p class="tarjeta-numero">{usuarios.length}</p>
                                <p class="tarjeta-texto">Total de usuarios</p>
                            </div>
                        </div>
                        <div class="tarjeta">
                            <span class="tarjeta-icono">
                                <img src="img/check.svg" alt="" width="20" height="20" />
                            </span>
                            <div>
                                <p class="tarjeta-numero">{activos}</p>
                                <p class="tarjeta-texto">Activos</p>
                            </div>
                        </div>
                        <div class="tarjeta">
                            <span class="tarjeta-icono">
                                <img src="img/escudo.svg" alt="" width="20" height="20" />
                            </span>
                            <div>
                                <p class="tarjeta-numero">{administradores}</p>
                                <p class="tarjeta-texto">Administradores</p>
                            </div>
                        </div>
                        <div class="tarjeta">
                            <span class="tarjeta-icono tarjeta-icono-vino">
                                <img src="img/bloquear-vino.svg" alt="" width="20" height="20" />
                            </span>
                            <div>
                                <p class="tarjeta-numero">{suspendidos}</p>
                                <p class="tarjeta-texto">Suspendidos</p>
                            </div>
                        </div>
                    </section>

                    <section class="tabla solo-escritorio">
                        <div class="herramientas">
                            <label class="buscador">
                                <img src="img/buscar.svg" alt="" width="18" height="18" />
                                <input
                                    type="text"
                                    id="buscar-escritorio"
                                    placeholder="Buscar por nombre o correo…"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                            </label>
                            <select
                                class="boton boton-blanco"
                                id="filtro-rol"
                                value={filtroRol}
                                onChange={(e) => setFiltroRol(e.target.value)}
                            >
                                <option value="">Rol: Todos</option>
                                <option>Administrador</option>
                                <option>Editor</option>
                                <option>Usuario</option>
                            </select>
                            <select
                                class="boton boton-blanco"
                                id="filtro-estado"
                                value={filtroEstado}
                                onChange={(e) => setFiltroEstado(e.target.value)}
                            >
                                <option value="">Estado: Todos</option>
                                <option>Activo</option>
                                <option>Inactivo</option>
                                <option>Suspendido</option>
                            </select>
                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th>Usuario</th>
                                    <th class="col-rol">Rol</th>
                                    <th class="col-estado">Estado</th>
                                    <th class="col-imagenes">Imágenes</th>
                                    <th class="col-acciones">Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="filas">
                                {visibles.map((usuario) => (
                                    <tr key={usuario.id}>
                                        <td>
                                            <div class="persona">
                                                <Avatar usuario={usuario} />
                                                <div>
                                                    <p class="persona-nombre">{usuario.nombre}</p>
                                                    <p class="persona-correo">{usuario.correo}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span class={"insignia rol " + claseRol(usuario.rol)}>{usuario.rol}</span>
                                        </td>
                                        <td>
                                            <InsigniaEstado estado={usuario.estado} />
                                        </td>
                                        <td class="total-imagenes">{usuario.total_imagenes}</td>
                                        <td>
                                            <div class="acciones">
                                                <a
                                                    href="#editar"
                                                    class="boton-icono editar"
                                                    onClick={() => elegir(usuario)}
                                                >
                                                    <img src="img/editar.svg" alt="Editar" width="18" height="18" />
                                                </a>
                                                <a
                                                    href="#estado"
                                                    class="boton-icono cambiar-estado"
                                                    onClick={() => elegir(usuario)}
                                                >
                                                    {usuario.estado === "Suspendido" ? (
                                                        <img
                                                            src="img/check-fila.svg"
                                                            alt="Reactivar"
                                                            width="18"
                                                            height="18"
                                                        />
                                                    ) : (
                                                        <img
                                                            src="img/bloquear.svg"
                                                            alt="Suspender"
                                                            width="18"
                                                            height="18"
                                                        />
                                                    )}
                                                </a>
                                                <a
                                                    href="#eliminar"
                                                    class="boton-icono boton-icono-vino eliminar"
                                                    onClick={() => elegir(usuario)}
                                                >
                                                    <img src="img/eliminar.svg" alt="Eliminar" width="18" height="18" />
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div class="paginacion">
                            <p id="mostrando">{mostrando}</p>
                        </div>
                    </section>

                    <section class="lista solo-movil">
                        <div class="busqueda-movil">
                            <label class="buscador">
                                <img src="img/buscar.svg" alt="" width="18" height="18" />
                                <input
                                    type="text"
                                    id="buscar-movil"
                                    placeholder="Buscar usuario…"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                            </label>
                            <a href="#filtros" class="boton-icono boton-icono-grande">
                                <img src="img/filtros.svg" alt="Filtros" width="18" height="18" />
                            </a>
                        </div>

                        <input type="radio" name="estado" id="ver-todos" class="filtro" defaultChecked />
                        <input type="radio" name="estado" id="ver-activos" class="filtro" />
                        <input type="radio" name="estado" id="ver-suspendidos" class="filtro" />

                        <div class="pestanas">
                            <label htmlFor="ver-todos" class="pestana">
                                Todos (<span id="cuenta-todos">{usuarios.length}</span>)
                            </label>
                            <label htmlFor="ver-activos" class="pestana">
                                Activos
                            </label>
                            <label htmlFor="ver-suspendidos" class="pestana">
                                Suspendidos
                            </label>
                        </div>

                        <p class="aviso" id="aviso-movil">
                            {avisoMovil}
                        </p>
                        <div class="tarjetas" id="tarjetas">
                            {visibles.map((usuario) => (
                                <div class={"usuario estado-" + usuario.estado.toLowerCase()} key={usuario.id}>
                                    <Avatar usuario={usuario} />
                                    <div class="usuario-datos">
                                        <p class="persona-nombre">{usuario.nombre}</p>
                                        <div class="insignias">
                                            <span class={"insignia rol " + claseRol(usuario.rol)}>{usuario.rol}</span>
                                            <InsigniaEstado estado={usuario.estado} />
                                        </div>
                                    </div>
                                    <a href="#opciones" class="mas-opciones" onClick={() => elegir(usuario)}>
                                        <img src="img/mas-opciones.svg" alt="Más opciones" width="22" height="22" />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                <BarraPestanas activa="" buscarEnEstaPagina={true} />
            </div>

            <Ventana id="nuevo" onSubmit={crearUsuario}>
                <h2>Nuevo usuario</h2>
                <div class="campo">
                    <label htmlFor="nuevo-nombre">Nombre completo *</label>
                    <input
                        type="text"
                        id="nuevo-nombre"
                        name="nombre"
                        minLength="2"
                        required
                        value={nuevo.nombre}
                        onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="nuevo-usuario">Usuario *</label>
                    <input
                        type="text"
                        id="nuevo-usuario"
                        name="usuario"
                        pattern="[^\s@]{3,40}"
                        title="De 3 a 40 caracteres: letras, números y símbolos, sin espacios ni @"
                        required
                        value={nuevo.usuario}
                        onChange={(e) => setNuevo({ ...nuevo, usuario: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="nuevo-correo">Correo *</label>
                    <input
                        type="email"
                        id="nuevo-correo"
                        name="correo"
                        required
                        value={nuevo.correo}
                        onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="nuevo-contrasena">Contraseña *</label>
                    <input
                        type="password"
                        id="nuevo-contrasena"
                        name="contrasena"
                        minLength="12"
                        pattern={PATRON_CONTRASENA}
                        title="Mínimo 12 caracteres, una mayúscula y un número"
                        placeholder="Mín. 12, una mayúscula y un número"
                        required
                        value={nuevo.contrasena}
                        onChange={(e) => setNuevo({ ...nuevo, contrasena: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="nuevo-rol">Rol</label>
                    <select
                        id="nuevo-rol"
                        name="rol"
                        value={nuevo.rol}
                        onChange={(e) => setNuevo({ ...nuevo, rol: e.target.value })}
                    >
                        <option>Usuario</option>
                        <option>Editor</option>
                        <option>Administrador</option>
                    </select>
                </div>
                <p class="mensaje-error">{avisos.nuevo}</p>
                <div class="ventana-botones">
                    <a href="#" class="boton boton-blanco">
                        Cancelar
                    </a>
                    <button type="submit" class="boton boton-verde">
                        Crear
                    </button>
                </div>
            </Ventana>

            <Ventana id="editar" onSubmit={guardarCambios}>
                <h2>Editar usuario</h2>
                <div class="campo">
                    <label htmlFor="editar-nombre">Nombre completo *</label>
                    <input
                        type="text"
                        id="editar-nombre"
                        name="nombre"
                        minLength="2"
                        required
                        value={editar.nombre}
                        onChange={(e) => setEditar({ ...editar, nombre: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="editar-correo">Correo *</label>
                    <input
                        type="email"
                        id="editar-correo"
                        name="correo"
                        required
                        value={editar.correo}
                        onChange={(e) => setEditar({ ...editar, correo: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="editar-contrasena">Contraseña (déjala vacía para no cambiarla)</label>
                    <input
                        type="password"
                        id="editar-contrasena"
                        name="contrasena"
                        minLength="12"
                        pattern={PATRON_CONTRASENA}
                        title="Mínimo 12 caracteres, una mayúscula y un número"
                        value={editar.contrasena}
                        onChange={(e) => setEditar({ ...editar, contrasena: e.target.value })}
                    />
                </div>
                <div class="campo">
                    <label htmlFor="editar-rol">Rol</label>
                    <select
                        id="editar-rol"
                        name="rol"
                        value={editar.rol}
                        onChange={(e) => setEditar({ ...editar, rol: e.target.value })}
                    >
                        <option>Usuario</option>
                        <option>Editor</option>
                        <option>Administrador</option>
                    </select>
                </div>
                <div class="campo">
                    <label htmlFor="editar-estado">Estado</label>
                    <select
                        id="editar-estado"
                        name="estado"
                        value={editar.estado}
                        onChange={(e) => setEditar({ ...editar, estado: e.target.value })}
                    >
                        <option>Activo</option>
                        <option>Inactivo</option>
                        <option>Suspendido</option>
                    </select>
                </div>
                <p class="mensaje-error">{avisos.editar}</p>
                <div class="ventana-botones">
                    <a href="#" class="boton boton-blanco">
                        Cancelar
                    </a>
                    <button type="submit" class="boton boton-verde">
                        Guardar
                    </button>
                </div>
            </Ventana>

            <Ventana id="estado">
                <h2 id="estado-titulo">{suspendido ? "¿Reactivar usuario?" : "¿Suspender usuario?"}</h2>
                <p id="estado-texto">
                    {elegido === null
                        ? ""
                        : suspendido
                          ? elegido.nombre + " podrá volver a entrar a la plataforma."
                          : elegido.nombre + " no podrá entrar hasta que lo reactives."}
                </p>
                <p class="mensaje-error">{avisos.estado}</p>
                <div class="ventana-botones">
                    <a href="#" class="boton boton-blanco">
                        Cancelar
                    </a>
                    <button type="button" class="boton boton-verde" id="confirmar-estado" onClick={cambiarEstado}>
                        Confirmar
                    </button>
                </div>
            </Ventana>

            <Ventana id="eliminar">
                <h2>¿Eliminar usuario?</h2>
                <p id="eliminar-texto">
                    {elegido ? "La cuenta de " + elegido.nombre + " se borrará de la base de datos." : ""}
                </p>
                <p class="mensaje-error">{avisos.eliminar}</p>
                <div class="ventana-botones">
                    <a href="#" class="boton boton-blanco">
                        Cancelar
                    </a>
                    <button type="button" class="boton boton-vino" id="confirmar-eliminar" onClick={eliminarUsuario}>
                        Eliminar
                    </button>
                </div>
            </Ventana>

            <Ventana id="opciones">
                <h2 id="opciones-titulo">{elegido ? elegido.nombre : "Opciones"}</h2>
                <a href="#editar" class="boton boton-blanco">
                    Editar
                </a>
                <a href="#estado" class="boton boton-blanco" id="opciones-estado">
                    {suspendido ? "Reactivar" : "Suspender"}
                </a>
                <a href="#eliminar" class="boton boton-vino">
                    Eliminar
                </a>
                <a href="#" class="boton boton-blanco">
                    Cerrar
                </a>
            </Ventana>

            <Ventana id="filtros">
                <h2>Filtrar por rol</h2>
                <select
                    class="boton boton-blanco"
                    id="filtro-rol-movil"
                    value={filtroRol}
                    onChange={(e) => setFiltroRol(e.target.value)}
                >
                    <option value="">Todos los roles</option>
                    <option>Administrador</option>
                    <option>Editor</option>
                    <option>Usuario</option>
                </select>
                <a href="#" class="boton boton-verde">
                    Listo
                </a>
            </Ventana>
        </>
    );
}

export default GestionUsuarios;
