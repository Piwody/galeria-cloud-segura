import { useState } from "react";
import FormularioLogin from "../organismos/FormularioLogin";
import PanelBienvenida from "../organismos/PanelBienvenida";
import VentanaAviso from "../organismos/VentanaAviso";
import VentanaRegistro from "../organismos/VentanaRegistro";
import { API_URL, SIN_CONEXION, textoDelError } from "../api";
import { validarRegistro } from "../validaciones";

const REGISTRO_VACIO = { nombre: "", apellido: "", usuario: "", correo: "", contrasena: "" };

function LoginPage({ alIngresar }) {
    const [login, setLogin] = useState({ correo: "", contrasena: "", recordar: true });
    const [mensaje, setMensaje] = useState({ texto: "", exito: false });
    const [ingresando, setIngresando] = useState(false);
    const [registro, setRegistro] = useState(REGISTRO_VACIO);
    const [mensajeRegistro, setMensajeRegistro] = useState("");
    const [registrando, setRegistrando] = useState(false);
    const [ventana, setVentana] = useState(null); // "registro", "recuperar", "solicitar" o null

    function ingresar() {
        if (login.correo.trim().length < 3 || login.contrasena === "") {
            setMensaje({ texto: "Escribe tu correo o usuario y tu contraseña.", exito: false });
            return;
        }
        setIngresando(true);
        fetch(API_URL + "/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identificador: login.correo.trim(), contrasena: login.contrasena }),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    setMensaje({ texto: textoDelError(data), exito: false });
                    return;
                }
                alIngresar(data, login.recordar);
            })
            .catch(() => setMensaje({ texto: SIN_CONEXION, exito: false }))
            .finally(() => setIngresando(false));
    }

    function cambiarRegistro(campo, valor) {
        let limpio = valor;
        if (campo === "nombre" || campo === "apellido") {
            limpio = valor.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, ""); // solo letras
        }
        if (campo === "usuario") {
            limpio = valor.replace(/[\s@]/g, ""); // sin espacios ni @
        }
        setRegistro({ ...registro, [campo]: limpio });
    }

    function registrarse() {
        const problema = validarRegistro(registro);
        if (problema) {
            setMensajeRegistro(problema);
            return;
        }
        setRegistrando(true);
        fetch(API_URL + "/auth/registro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...registro, correo: registro.correo.trim() }),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    setMensajeRegistro(textoDelError(data));
                    return;
                }
                setRegistro(REGISTRO_VACIO);
                setMensajeRegistro("");
                setVentana(null);
                setLogin({ ...login, correo: data.correo, contrasena: "" });
                setMensaje({ texto: "Cuenta creada. Escribe tu contraseña para ingresar.", exito: true });
            })
            .catch(() => setMensajeRegistro(SIN_CONEXION))
            .finally(() => setRegistrando(false));
    }

    return (
        <main className="flex min-h-screen flex-col md:flex-row">
            <PanelBienvenida />
            <section className="-mt-8 flex flex-1 justify-center rounded-t-[28px] bg-papel px-6 pt-8 pb-10 md:mt-0 md:items-center md:rounded-none md:p-10">
                <FormularioLogin
                    login={login}
                    setLogin={setLogin}
                    mensaje={mensaje}
                    ingresando={ingresando}
                    alIngresar={ingresar}
                    alAbrir={setVentana}
                />
            </section>

            {ventana === "registro" && (
                <VentanaRegistro
                    registro={registro}
                    alCambiar={cambiarRegistro}
                    mensaje={mensajeRegistro}
                    registrando={registrando}
                    alRegistrar={registrarse}
                    alCerrar={() => setVentana(null)}
                />
            )}
            {(ventana === "recuperar" || ventana === "solicitar") && (
                <VentanaAviso tipo={ventana} alCerrar={() => setVentana(null)} />
            )}
        </main>
    );
}

export default LoginPage;
