import { useEffect, useState } from "react";
import FiltrosUsuarios from "../molecules/FiltrosUsuarios";
import BarraLateral from "../organism/BarraLateral";
import BarraPestanas from "../organism/BarraPestanas";
import EncabezadoUsuarios from "../organism/EncabezadoUsuarios";
import ListaUsuariosMovil from "../organism/ListaUsuariosMovil";
import TablaUsuarios from "../organism/TablaUsuarios";
import TarjetasResumen from "../organism/TarjetasResumen";
import VentanaEditarUsuario from "../organism/VentanaEditarUsuario";
import VentanaEliminarUsuario from "../organism/VentanaEliminarUsuario";
import VentanaEstadoUsuario from "../organism/VentanaEstadoUsuario";
import VentanaFiltroRol from "../organism/VentanaFiltroRol";
import VentanaNuevoUsuario from "../organism/VentanaNuevoUsuario";
import VentanaOpcionesUsuario from "../organism/VentanaOpcionesUsuario";
import { API_URL, SIN_CONEXION, cerrarVentana, revisarRespuesta, textoDelError, token } from "../servicios/api";

const NUEVO_VACIO = {
    nombre: "",
    usuario: "",
    correo: "",
    contrasena: "",
    rol: "Usuario",
};

const AVISOS_VACIOS = {
    nuevo: "",
    editar: "",
    estado: "",
    eliminar: "",
};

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
    const [avisos, setAvisos] = useState(AVISOS_VACIOS);

    function cargarUsuarios() {
        fetch(API_URL + "/usuarios", { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setError(textoDelError(data));
                    return;
                }
                setUsuarios(data);
                setError("");
            })
            .catch(() => setError(SIN_CONEXION))
            .finally(() => setCargando(false));
    }

    useEffect(() => {
        cargarUsuarios();
    }, []);

    function avisar(ventana, texto) {
        setAvisos({ ...avisos, [ventana]: texto });
    }

    // Manda un cambio a la API; si sale bien cierra la ventana y recarga la tabla
    function enviarCambio(metodo, ruta, datos, ventana) {
        fetch(API_URL + ruta, {
            method: metodo,
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
            body: JSON.stringify(datos),
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    avisar(ventana, textoDelError(data));
                    return;
                }
                setNuevo(NUEVO_VACIO);
                setAvisos(AVISOS_VACIOS);
                cerrarVentana();
                cargarUsuarios();
            })
            .catch(() => avisar(ventana, SIN_CONEXION));
    }

    function elegir(usuario) {
        setElegido(usuario);
        setEditar({ ...usuario, contrasena: "" });
        setAvisos(AVISOS_VACIOS);
    }

    function crearUsuario(evento) {
        evento.preventDefault();
        if (!evento.target.checkValidity()) {
            evento.target.reportValidity();
            return;
        }
        enviarCambio("POST", "/usuarios", nuevo, "nuevo");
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
        enviarCambio("PUT", "/usuarios/" + elegido.id, cambios, "editar");
    }

    function cambiarEstado() {
        const nuevoEstado = elegido.estado === "Suspendido" ? "Activo" : "Suspendido";
        enviarCambio("PUT", "/usuarios/" + elegido.id, { estado: nuevoEstado }, "estado");
    }

    function eliminarUsuario() {
        enviarCambio("DELETE", "/usuarios/" + elegido.id, {}, "eliminar");
    }

    const texto = busqueda.toLowerCase();
    const visibles = usuarios.filter((usuario) => {
        const datos = (usuario.nombre + " " + usuario.usuario + " " + usuario.correo).toLowerCase();
        if (!datos.includes(texto)) return false;
        if (filtroRol && usuario.rol !== filtroRol) return false;
        if (filtroEstado && usuario.estado !== filtroEstado) return false;
        return true;
    });

    return (
        <>
            <div className="pagina">
                <BarraLateral activo="usuarios" />

                <main className="contenido">
                    <EncabezadoUsuarios usuarios={usuarios} />
                    <TarjetasResumen usuarios={usuarios} />
                    <TablaUsuarios
                        usuarios={visibles}
                        total={usuarios.length}
                        cargando={cargando}
                        error={error}
                        alElegir={elegir}
                    >
                        <FiltrosUsuarios
                            busqueda={busqueda}
                            setBusqueda={setBusqueda}
                            filtroRol={filtroRol}
                            setFiltroRol={setFiltroRol}
                            filtroEstado={filtroEstado}
                            setFiltroEstado={setFiltroEstado}
                        />
                    </TablaUsuarios>
                    <ListaUsuariosMovil
                        usuarios={visibles}
                        total={usuarios.length}
                        cargando={cargando}
                        error={error}
                        busqueda={busqueda}
                        setBusqueda={setBusqueda}
                        alElegir={elegir}
                    />
                </main>

                <BarraPestanas activa="" buscarEnEstaPagina={true} />
            </div>

            <VentanaNuevoUsuario nuevo={nuevo} setNuevo={setNuevo} aviso={avisos.nuevo} alCrear={crearUsuario} />
            <VentanaEditarUsuario editar={editar} setEditar={setEditar} aviso={avisos.editar} alGuardar={guardarCambios} />
            <VentanaEstadoUsuario elegido={elegido} aviso={avisos.estado} alConfirmar={cambiarEstado} />
            <VentanaEliminarUsuario elegido={elegido} aviso={avisos.eliminar} alConfirmar={eliminarUsuario} />
            <VentanaOpcionesUsuario elegido={elegido} />
            <VentanaFiltroRol filtroRol={filtroRol} setFiltroRol={setFiltroRol} />
        </>
    );
}

export default GestionUsuarios;
