import { LuCloud, LuLock, LuShield, LuUser } from "react-icons/lu";
import { useEffect, useState } from "react";
import Ventana from "../molecules/Ventana";
import { cerrarSesion, cerrarVentana, guardarSesion, llamarApi } from "../servicios/api";
import LogoFlor from "../atoms/LogoFlor";

const REGLAS_CONTRASENA = [
    {
        clave: "largo",
        texto: "Mínimo 12 caracteres",
        cumple: (valor) => valor.length >= 12,
    },
    {
        clave: "mayuscula",
        texto: "Al menos una letra mayúscula",
        cumple: (valor) => /[A-ZÁÉÍÓÚÜÑ]/.test(valor),
    },
    {
        clave: "numero",
        texto: "Al menos un número",
        cumple: (valor) => /[0-9]/.test(valor),
    },
];

const REGISTRO_VACIO = {
    nombre: "",
    apellido: "",
    usuario: "",
    correo: "",
    contrasena: "",
};

const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarRegistro(datos) {
    if (datos.nombre.length < 2) return "El nombre debe tener al menos 2 letras.";
    if (datos.apellido.length < 2) return "El apellido debe tener al menos 2 letras.";
    if (datos.usuario.length < 3) return "El usuario debe tener entre 3 y 40 caracteres.";
    if (!PATRON_CORREO.test(datos.correo.trim())) return "Escribe un correo válido.";
    if (!REGLAS_CONTRASENA.every((regla) => regla.cumple(datos.contrasena))) {
        return "La contraseña debe tener mínimo 12 caracteres, una mayúscula y un número.";
    }
    return "";
}

function InicioSesion() {
    const [login, setLogin] = useState({
        correo: "",
        contrasena: "",
        recordar: true,
    });
    const [mensajeLogin, setMensajeLogin] = useState({
        texto: "",
        exito: false,
    });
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
        llamarApi(
            "POST",
            "/auth/login",
            {
                identificador: identificador,
                contrasena: login.contrasena,
            },
            (usuario) => {
                guardarSesion(usuario, login.recordar);
                location.href = "../02-galeria-principal/index.html";
            },
            (texto) => {
                setMensajeLogin({ texto: texto, exito: false });
                setIngresando(false);
            },
        );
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
        llamarApi(
            "POST",
            "/auth/registro",
            {
                nombre: registro.nombre.trim(),
                apellido: registro.apellido.trim(),
                usuario: registro.usuario.trim(),
                correo: registro.correo.trim(),
                contrasena: registro.contrasena,
            },
            (usuario) => {
                setRegistrando(false);
                setRegistro(REGISTRO_VACIO);
                cerrarVentana();
                setLogin({ ...login, correo: usuario.correo, contrasena: "" });
                setMensajeLogin({ texto: "Cuenta creada. Escribe tu contraseña para ingresar.", exito: true });
                document.getElementById("contrasena").focus();
            },
            (texto) => {
                setMensajeRegistro(texto);
                setRegistrando(false);
            },
        );
    }

    return (
        <>
            <main className="contenedor">
                <section className="presentacion">
                    <header className="logo">
                        <LogoFlor size={30} color="var(--uide-dorado-claro)" />
                        <span>Muralia</span>
                    </header>
                    <div className="mensaje">
                        <p className="etiqueta">EST. 2026</p>
                        <h1>
                            Tu galería,
                            <br />
                            segura en la nube.
                        </h1>
                        <p className="descripcion solo-grande">
                            Organiza, comparte y protege tus imágenes con Galería Cloud Segura. Acceso controlado por
                            roles y almacenamiento en AWS.
                        </p>
                        <p className="descripcion solo-movil">Accede para ver y gestionar tus imágenes.</p>
                    </div>
                    <footer className="caracteristicas">
                        <p>
                            <LuShield size={18} color="var(--uide-dorado-claro)" />
                            Acceso por roles (Administrador · Editor · Usuario)
                        </p>
                        <p>
                            <LuCloud size={18} color="var(--uide-dorado-claro)" />
                            Imágenes almacenadas en AWS S3
                        </p>
                        <p>
                            <LuLock size={18} color="var(--uide-dorado-claro)" />
                            Conexión cifrada (HTTPS)
                        </p>
                    </footer>
                </section>
                <section className="zona-login">
                    <div className="tarjeta-login">
                        <h2>Iniciar sesión</h2>
                        <p className="subtitulo">Ingresa con tu correo o usuario para continuar.</p>
                        <form id="form-login" onSubmit={ingresar} noValidate>
                            <div className="campo">
                                <label htmlFor="correo">Correo o usuario</label>
                                <div className="entrada">
                                    <LuUser size={18} color="var(--uide-gris)" />
                                    <input
                                        type="text"
                                        id="correo"
                                        name="correo"
                                        placeholder="tu.correo@muralia.com"
                                        autoComplete="username"
                                        value={login.correo}
                                        onChange={(e) => setLogin({ ...login, correo: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="campo">
                                <label htmlFor="contrasena">Contraseña</label>
                                <div className="entrada">
                                    <LuLock size={18} color="var(--uide-gris)" />
                                    <input
                                        type="password"
                                        id="contrasena"
                                        name="contrasena"
                                        placeholder="Tu contraseña"
                                        autoComplete="current-password"
                                        value={login.contrasena}
                                        onChange={(e) => setLogin({ ...login, contrasena: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="opciones">
                                <label className="recordar">
                                    <input
                                        type="checkbox"
                                        name="recordar"
                                        checked={login.recordar}
                                        onChange={(e) => setLogin({ ...login, recordar: e.target.checked })}
                                    />
                                    <span>Recordarme</span>
                                </label>

                                <a href="#recuperar">¿Olvidaste tu contraseña?</a>
                            </div>
                            <p
                                className={mensajeLogin.exito ? "mensaje-form exito" : "mensaje-form"}
                                id="mensaje-login"
                                role="alert"
                            >
                                {mensajeLogin.texto}
                            </p>
                            <button type="submit" className="boton-ingresar" id="boton-ingresar" disabled={ingresando}>
                                {ingresando ? "Ingresando…" : "Ingresar"}
                            </button>
                        </form>
                        <a className="boton-secundario boton-registro" href="#registro">
                            Registrar nuevo usuario
                        </a>
                        <div className="separador">
                            <span></span>
                            <p>o</p>
                            <span></span>
                        </div>
                        <p className="solicitud">
                            ¿No tienes cuenta? <a href="#solicitar">Solicitar acceso al administrador</a>
                        </p>
                    </div>
                </section>
            </main>

            <Ventana id="registro" onSubmit={registrarse}>
                <h2>Registrar nuevo usuario</h2>
                <p>Crea tu cuenta para subir y guardar imágenes en Muralia.</p>
                <div className="fila-campos">
                    <div className="campo">
                        <label htmlFor="registro-nombre">Nombre *</label>
                        <div className="entrada">
                            <LuUser size={18} color="var(--uide-gris)" />
                            <input
                                type="text"
                                id="registro-nombre"
                                name="nombre"
                                placeholder="Ej. Gabriel"
                                maxLength="50"
                                autoComplete="given-name"
                                value={registro.nombre}
                                onChange={(e) => cambiarRegistro("nombre", e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="campo">
                        <label htmlFor="registro-apellido">Apellido *</label>
                        <div className="entrada">
                            <LuUser size={18} color="var(--uide-gris)" />
                            <input
                                type="text"
                                id="registro-apellido"
                                name="apellido"
                                placeholder="Ej. Terán"
                                maxLength="50"
                                autoComplete="family-name"
                                value={registro.apellido}
                                onChange={(e) => cambiarRegistro("apellido", e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <div className="campo">
                    <label htmlFor="registro-usuario">Usuario *</label>
                    <div className="entrada">
                        <LuUser size={18} color="var(--uide-gris)" />
                        <input
                            type="text"
                            id="registro-usuario"
                            name="usuario"
                            placeholder="ej. gabriel.teran"
                            maxLength="40"
                            autoComplete="username"
                            value={registro.usuario}
                            onChange={(e) => cambiarRegistro("usuario", e.target.value)}
                        />
                    </div>
                </div>
                <div className="campo">
                    <label htmlFor="registro-correo">Correo *</label>
                    <div className="entrada">
                        <LuUser size={18} color="var(--uide-gris)" />
                        <input
                            type="email"
                            id="registro-correo"
                            name="correo"
                            placeholder="tu.correo@muralia.com"
                            autoComplete="email"
                            value={registro.correo}
                            onChange={(e) => cambiarRegistro("correo", e.target.value)}
                        />
                    </div>
                </div>
                <div className="campo">
                    <label htmlFor="registro-contrasena">Contraseña *</label>
                    <div className="entrada">
                        <LuLock size={18} color="var(--uide-gris)" />
                        <input
                            type="password"
                            id="registro-contrasena"
                            name="contrasena"
                            placeholder="Crea una contraseña segura"
                            aria-describedby="requisitos-contrasena"
                            autoComplete="new-password"
                            value={registro.contrasena}
                            onChange={(e) => cambiarRegistro("contrasena", e.target.value)}
                        />
                    </div>
                    <ul className="requisitos" id="requisitos-contrasena">
                        {REGLAS_CONTRASENA.map((regla) => (
                            <li key={regla.clave} className={regla.cumple(registro.contrasena) ? "cumple" : ""}>
                                {regla.texto}
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="mensaje-form" id="mensaje-registro" role="alert">
                    {mensajeRegistro}
                </p>
                <div className="ventana-botones">
                    <a href="#" className="boton-secundario">
                        Cancelar
                    </a>
                    <button type="submit" className="boton-ingresar" id="boton-registrar" disabled={registrando}>
                        {registrando ? "Registrando…" : "Registrarme"}
                    </button>
                </div>
            </Ventana>

            <Ventana id="recuperar">
                <h2>Recuperar contraseña</h2>
                <p>Escribe tu correo y te enviaremos un enlace para crear una contraseña nueva.</p>
                <div className="campo">
                    <label htmlFor="correo-recuperar">Correo</label>
                    <div className="entrada">
                        <LuUser size={18} color="var(--uide-gris)" />
                        <input type="email" id="correo-recuperar" placeholder="tu.correo@muralia.com" />
                    </div>
                </div>
                <div className="ventana-botones">
                    <a href="#" className="boton-secundario">
                        Cancelar
                    </a>
                    <a href="#" className="boton-ingresar">
                        Enviar enlace
                    </a>
                </div>
            </Ventana>

            <Ventana id="solicitar">
                <h2>Solicitar acceso</h2>
                <p>El administrador revisará tu solicitud y te dará un rol.</p>
                <div className="campo">
                    <label htmlFor="nombre-solicitud">Nombre completo</label>
                    <div className="entrada">
                        <LuUser size={18} color="var(--uide-gris)" />
                        <input type="text" id="nombre-solicitud" placeholder="Tu nombre" />
                    </div>
                </div>
                <div className="campo">
                    <label htmlFor="correo-solicitud">Correo</label>
                    <div className="entrada">
                        <LuUser size={18} color="var(--uide-gris)" />
                        <input type="email" id="correo-solicitud" placeholder="tu.correo@muralia.com" />
                    </div>
                </div>
                <div className="ventana-botones">
                    <a href="#" className="boton-secundario">
                        Cancelar
                    </a>
                    <a href="#" className="boton-ingresar">
                        Enviar solicitud
                    </a>
                </div>
            </Ventana>
        </>
    );
}

export default InicioSesion;
