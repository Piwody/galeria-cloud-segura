import { LuLock, LuUser } from "react-icons/lu";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";

function FormularioLogin({ login, setLogin, mensaje, ingresando, alIngresar, alRegistro }) {
    function enviar(evento) {
        evento.preventDefault();
        alIngresar();
    }

    return (
        <div className="w-full md:max-w-[468px] md:rounded-[28px] md:border md:border-linea md:bg-white md:p-11 md:shadow-xl">
            <h2 className="font-titulo text-[28px] md:text-4xl">Iniciar sesión</h2>
            <p className="mt-1 mb-5 hidden text-gris md:block">Ingresa con tu correo o usuario para continuar.</p>
            <form onSubmit={enviar} noValidate className="mt-5 flex flex-col gap-4 md:mt-0">
                <CampoTexto
                    id="correo"
                    etiqueta="Correo o usuario"
                    icono={LuUser}
                    placeholder="tu.correo@muralia.com"
                    autoComplete="username"
                    valor={login.correo}
                    alCambiar={(valor) => setLogin({ ...login, correo: valor })}
                />
                <CampoTexto
                    id="contrasena"
                    etiqueta="Contraseña"
                    icono={LuLock}
                    tipo="password"
                    placeholder="Tu contraseña"
                    autoComplete="current-password"
                    valor={login.contrasena}
                    alCambiar={(valor) => setLogin({ ...login, contrasena: valor })}
                />
                <label className="flex cursor-pointer items-center gap-2 text-[13px]">
                    <input
                        type="checkbox"
                        checked={login.recordar}
                        onChange={(e) => setLogin({ ...login, recordar: e.target.checked })}
                        className="h-[18px] w-[18px] accent-vino"
                    />
                    Recordarme
                </label>
                <p
                    role="alert"
                    className={"min-h-5 text-[13px] " + (mensaje.exito ? "text-green-700" : "text-red-700")}
                >
                    {mensaje.texto}
                </p>
                <Boton tipo="submit" disabled={ingresando} clase="text-base">
                    {ingresando ? "Ingresando…" : "Ingresar"}
                </Boton>
            </form>
            <Boton color="blanco" clase="mt-3 w-full" onClick={alRegistro}>
                Registrar nuevo usuario
            </Boton>
        </div>
    );
}

export default FormularioLogin;
