import { useEffect, useState } from "react";
import FormularioLogin from "../organism/FormularioLogin";
import PanelBienvenida from "../organism/PanelBienvenida";
import VentanaRecuperar from "../organism/VentanaRecuperar";
import VentanaRegistro from "../organism/VentanaRegistro";
import VentanaSolicitar from "../organism/VentanaSolicitar";
import { API_URL, SIN_CONEXION, cerrarSesion, cerrarVentana, guardarSesion, textoDelError } from "../servicios/api";
import { validarRegistro } from "../servicios/validaciones";

const REGISTRO_VACIO = {
    nombre: "",
    apellido: "",
    usuario: "",
    correo: "",
    contrasena: "",
};

function InicioSesion() {
    const [login, setLogin] = useState({ correo: "", contrasena: "", recordar: true });
    const [mensajeLogin, setMensajeLogin] = useState({ texto: "", exito: false });
    const [ingresando, setIngresando] = useState(false);
    const [registro, setRegistro] = useState(REGISTRO_VACIO);
    const [mensajeRegistro, setMensajeRegistro] = useState("");
    const [registrando, setRegistrando] = useState(false);

    useEffect(() => {
        cerrarSesion();
    }, []);

    function ingresar(evento) {
        evento.preventDefault();
        const identificador = login.correo.trim();
        if (identificador.length < 3 || login.contrasena === "") {
            setMensajeLogin({ texto: "Escribe tu correo o usuario y tu contraseña.", exito: false });
            return;
        }
        setIngresando(true);
        setMensajeLogin({ texto: "", exito: false });
        // Aquí no se usa revisarRespuesta: una contraseña equivocada también responde 401
        fetch(API_URL + "/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identificador: identificador, contrasena: login.contrasena }),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    setMensajeLogin({ texto: textoDelError(data), exito: false });
                    setIngresando(false);
                    return;
                }
                guardarSesion(data, login.recordar);
                location.href = "../02-galeria-principal/index.html";
            })
            .catch(() => {
                setMensajeLogin({ texto: SIN_CONEXION, exito: false });
                setIngresando(false);
            });
    }

    function cambiarRegistro(campo, valor) {
        let limpio = valor;
        if (campo === "nombre" || campo === "apellido") {
            limpio = valor.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, "");
        }
        if (campo === "usuario") {
            limpio = valor.replace(/[\s@]/g, "");
        }
        setRegistro({ ...registro, [campo]: limpio });
    }

    function registrarse(evento) {
        evento.preventDefault();
        const problema = validarRegistro(registro);
        if (problema) {
            setMensajeRegistro(problema);
            return;
        }
        setRegistrando(true);
        setMensajeRegistro("");
        const datos = {
            nombre: registro.nombre.trim(),
            apellido: registro.apellido.trim(),
            usuario: registro.usuario.trim(),
            correo: registro.correo.trim(),
            contrasena: registro.contrasena,
        };
        fetch(API_URL + "/auth/registro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    setMensajeRegistro(textoDelError(data));
                    return;
                }
                setRegistro(REGISTRO_VACIO);
                cerrarVentana();
                setLogin({ ...login, correo: data.correo, contrasena: "" });
                setMensajeLogin({ texto: "Cuenta creada. Escribe tu contraseña para ingresar.", exito: true });
                document.getElementById("contrasena").focus();
            })
            .catch(() => setMensajeRegistro(SIN_CONEXION))
            .finally(() => setRegistrando(false));
    }

    return (
        <>
            <main className="contenedor">
                <PanelBienvenida />
                <FormularioLogin
                    login={login}
                    setLogin={setLogin}
                    mensaje={mensajeLogin}
                    ingresando={ingresando}
                    alIngresar={ingresar}
                />
            </main>

            <VentanaRegistro
                registro={registro}
                alCambiar={cambiarRegistro}
                mensaje={mensajeRegistro}
                registrando={registrando}
                alRegistrar={registrarse}
            />
            <VentanaRecuperar />
            <VentanaSolicitar />
        </>
    );
}

export default InicioSesion;
