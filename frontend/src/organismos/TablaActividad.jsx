import Avatar from "../atoms/Avatar";
import Skeleton from "../atoms/Skeleton";
import { fechaCorta, hora } from "../api";

const ACCIONES = {
    login_correcto: "Inició sesión",
    login_fallido: "Contraseña incorrecta",
    login_bloqueado: "Intento con la cuenta bloqueada",
    login_cuenta_inactiva: "Intento con una cuenta inactiva",
    cuenta_bloqueada: "Cuenta bloqueada por intentos",
    registro_cuenta: "Se registró",
    usuario_creado: "Creó un usuario",
    usuario_eliminado: "Eliminó un usuario",
    cambio_rol: "Cambió un rol",
    cambio_estado: "Cambió un estado",
    imagen_creada: "Subió una imagen",
    imagen_eliminada: "Eliminó una imagen",
    acceso_denegado: "Acceso denegado",
};

// Últimos movimientos del registro de auditoría de la API
function TablaActividad({ actividad, usuarios, cargando }) {
    // Busca el usuario de cada registro; si ya no existe se muestra "Usuario eliminado"
    function usuarioDe(registro) {
        const usuario = usuarios.find((u) => u.id === registro.usuario_id);
        return usuario || { id: 0, nombre: "Usuario eliminado" };
    }

    return (
        <section className="overflow-hidden md:rounded-[20px] md:border md:border-linea md:bg-white">
            <h2 className="mb-3 text-[11px] font-bold tracking-[1.3px] text-vino uppercase md:mb-0 md:px-5 md:py-4 md:font-titulo md:text-xl md:font-medium md:tracking-normal md:text-texto md:normal-case">
                Actividad reciente
            </h2>
            {cargando && <Skeleton clase="m-5 h-40" />}
            <div className="flex flex-col gap-2 md:gap-0">
                {actividad.map((registro) => (
                    <div
                        key={registro.id}
                        className="flex items-center gap-3 rounded-2xl border border-linea bg-white p-3.5 md:rounded-none md:border-0 md:border-t md:px-5 md:py-3"
                    >
                        <Avatar usuario={usuarioDe(registro)} />
                        <p className="flex-1 font-bold md:w-1/3 md:flex-none">{usuarioDe(registro).nombre}</p>
                        <p className="hidden flex-1 md:block">{ACCIONES[registro.accion] || registro.accion}</p>
                        <p className="text-xs text-gris md:w-40">
                            <span className="md:hidden">{(ACCIONES[registro.accion] || registro.accion) + " · "}</span>
                            {fechaCorta(registro.fecha) + ", " + hora(registro.fecha)}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TablaActividad;
