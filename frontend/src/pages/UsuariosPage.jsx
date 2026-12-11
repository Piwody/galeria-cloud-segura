import { useEffect, useState } from "react";
import { LuDownload, LuPlus } from "react-icons/lu";
import Boton from "../atoms/Boton";
import VentanaConfirmar from "../moleculas/VentanaConfirmar";
import ResumenUsuarios from "../organismos/ResumenUsuarios";
import TablaUsuarios from "../organismos/TablaUsuarios";
import VentanaUsuario from "../organismos/VentanaUsuario";
import { SIN_CONEXION, enviar, pedir, textoDelError } from "../api";

function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtroRol, setFiltroRol] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("");
    const [ventana, setVentana] = useState(null);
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
            cambios.contrasena = datos.contrasena;
        }
        enviarCambio("PUT", "/usuarios/" + elegido.id, cambios);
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
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="font-titulo text-3xl leading-tight md:text-4xl">Gestión de usuarios</h1>
                    <p className="mt-1 text-gris">Administra cuentas, roles y estados de acceso a la plataforma.</p>
                </div>
                <div className="flex gap-3">
                    <Boton color="blanco" onClick={exportar}>
                        <LuDownload size={18} />
                        Exportar
                    </Boton>
                    <Boton onClick={() => abrir("nuevo", null)}>
                        <LuPlus size={18} />
                        Nuevo usuario
                    </Boton>
                </div>
            </header>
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
        </>
    );
}

export default UsuariosPage;
