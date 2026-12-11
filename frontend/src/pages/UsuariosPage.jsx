import { useEffect, useState } from "react";
import VentanaConfirmar from "../moleculas/VentanaConfirmar";
import EncabezadoUsuarios from "../organismos/EncabezadoUsuarios";
import ListaUsuariosMovil from "../organismos/ListaUsuariosMovil";
import ResumenUsuarios from "../organismos/ResumenUsuarios";
import TablaUsuarios from "../organismos/TablaUsuarios";
import VentanaFiltroRol from "../organismos/VentanaFiltroRol";
import VentanaOpciones from "../organismos/VentanaOpciones";
import VentanaUsuario from "../organismos/VentanaUsuario";
import { SIN_CONEXION, enviar, pedir, textoDelError } from "../api";

// Solo para el administrador
function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtroRol, setFiltroRol] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("");
    const [ventana, setVentana] = useState(null); // "nuevo", "editar", "estado", "eliminar", "opciones", "filtros" o null
    const [elegido, setElegido] = useState(null);
    const [aviso, setAviso] = useState("");

    function cargarUsuarios() {
        pedir("/usuarios")
            .then((res) => res.json())
            .then((data) => (data.detail ? setError(textoDelError(data)) : setUsuarios(data)))
            .catch(() => setError(SIN_CONEXION))
            .finally(() => setCargando(false));
    }

    useEffect(() => {
        cargarUsuarios();
    }, []);

    function abrir(nombre, usuario) {
        setVentana(nombre);
        setElegido(usuario);
        setAviso("");
    }

    // Manda el cambio a la API; si sale bien cierra la ventana y vuelve a pedir la lista
    function enviarCambio(metodo, ruta, datos) {
        enviar(metodo, ruta, datos)
            .then((res) => (res.status === 204 ? {} : res.json()))
            .then((data) => {
                if (data.detail) {
                    setAviso(textoDelError(data));
                    return;
                }
                setVentana(null);
                cargarUsuarios();
            })
            .catch(() => setAviso(SIN_CONEXION));
    }

    function guardar(datos) {
        if (elegido === null) {
            enviarCambio("POST", "/usuarios", datos);
            return;
        }
        const cambios = { nombre: datos.nombre, correo: datos.correo, rol: datos.rol, estado: datos.estado };
        if (datos.contrasena !== "") {
            cambios.contrasena = datos.contrasena; // vacía = no cambiarla
        }
        enviarCambio("PUT", "/usuarios/" + elegido.id, cambios);
    }

    const texto = busqueda.toLowerCase();
    const visibles = usuarios.filter((usuario) => {
        const coincideTexto = (usuario.nombre + " " + usuario.usuario + " " + usuario.correo)
            .toLowerCase()
            .includes(texto);
        const coincideRol = filtroRol === "" || usuario.rol === filtroRol;
        const coincideEstado = filtroEstado === "" || usuario.estado === filtroEstado;
        return coincideTexto && coincideRol && coincideEstado;
    });
    const suspendido = elegido !== null && elegido.estado === "Suspendido";

    return (
        <>
            <EncabezadoUsuarios usuarios={usuarios} alNuevo={() => abrir("nuevo", null)} />
            <ResumenUsuarios usuarios={usuarios} />
            <TablaUsuarios
                usuarios={visibles}
                total={usuarios.length}
                cargando={cargando}
                error={error}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                filtroRol={filtroRol}
                setFiltroRol={setFiltroRol}
                filtroEstado={filtroEstado}
                setFiltroEstado={setFiltroEstado}
                alAbrir={abrir}
            />
            <ListaUsuariosMovil
                usuarios={visibles}
                total={usuarios.length}
                cargando={cargando}
                error={error}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                filtroEstado={filtroEstado}
                setFiltroEstado={setFiltroEstado}
                alAbrir={abrir}
            />

            {(ventana === "nuevo" || ventana === "editar") && (
                <VentanaUsuario elegido={elegido} aviso={aviso} alGuardar={guardar} alCerrar={() => setVentana(null)} />
            )}
            {ventana === "estado" && (
                <VentanaConfirmar
                    titulo={suspendido ? "¿Reactivar usuario?" : "¿Suspender usuario?"}
                    texto={
                        elegido.nombre +
                        (suspendido
                            ? " podrá volver a entrar a la plataforma."
                            : " no podrá entrar hasta que lo reactives.")
                    }
                    error={aviso}
                    textoBoton="Confirmar"
                    alConfirmar={() =>
                        enviarCambio("PUT", "/usuarios/" + elegido.id, { estado: suspendido ? "Activo" : "Suspendido" })
                    }
                    alCerrar={() => setVentana(null)}
                />
            )}
            {ventana === "eliminar" && (
                <VentanaConfirmar
                    titulo="¿Eliminar usuario?"
                    texto={"La cuenta de " + elegido.nombre + " se borrará de la base de datos."}
                    error={aviso}
                    textoBoton="Eliminar"
                    alConfirmar={() => enviarCambio("DELETE", "/usuarios/" + elegido.id, {})}
                    alCerrar={() => setVentana(null)}
                />
            )}
            {ventana === "opciones" && (
                <VentanaOpciones elegido={elegido} alAbrir={abrir} alCerrar={() => setVentana(null)} />
            )}
            {ventana === "filtros" && (
                <VentanaFiltroRol filtroRol={filtroRol} setFiltroRol={setFiltroRol} alCerrar={() => setVentana(null)} />
            )}
        </>
    );
}

export default UsuariosPage;
