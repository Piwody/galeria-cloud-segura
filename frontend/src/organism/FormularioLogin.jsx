import { LuLock, LuUser } from "react-icons/lu";
import CampoConIcono from "../molecules/CampoConIcono";

function FormularioLogin({ login, setLogin, mensaje, ingresando, alIngresar }) {
    return (
        <section className="zona-login">
            <div className="tarjeta-login">
                <h2>Iniciar sesión</h2>
                <p className="subtitulo">Ingresa con tu correo o usuario para continuar.</p>
                <form id="form-login" onSubmit={alIngresar} noValidate>
                    <CampoConIcono
                        id="correo"
                        etiqueta="Correo o usuario"
                        icono={LuUser}
                        tipo="text"
                        placeholder="tu.correo@muralia.com"
                        autoComplete="username"
                        valor={login.correo}
                        alCambiar={(valor) => setLogin({ ...login, correo: valor })}
                    />
                    <CampoConIcono
                        id="contrasena"
                        etiqueta="Contraseña"
                        icono={LuLock}
                        tipo="password"
                        placeholder="Tu contraseña"
                        autoComplete="current-password"
                        valor={login.contrasena}
                        alCambiar={(valor) => setLogin({ ...login, contrasena: valor })}
                    />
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
                    <p className={mensaje.exito ? "mensaje-form exito" : "mensaje-form"} id="mensaje-login" role="alert">
                        {mensaje.texto}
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
    );
}

export default FormularioLogin;
