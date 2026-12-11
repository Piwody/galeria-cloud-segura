import { LuBookmark, LuHeart, LuImage, LuLayoutGrid, LuLogOut, LuShieldCheck, LuUsers } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import LogoFlor from "../atoms/LogoFlor";

const MENU = [
    { pagina: "galeria", texto: "Galería", icono: LuLayoutGrid },
    { pagina: "mis-imagenes", texto: "Mis imágenes", icono: LuImage },
    { pagina: "favoritos", texto: "Favoritos", icono: LuHeart },
    { pagina: "guardados", texto: "Guardados", icono: LuBookmark },
];

const ADMINISTRACION = [
    { pagina: "usuarios", texto: "Usuarios", icono: LuUsers },
    { pagina: "seguridad", texto: "Seguridad", icono: LuShieldCheck },
];

const TITULO_MENU = "mt-8 mb-1 text-[11px] font-bold tracking-[1.3px] text-dorado-claro/55 uppercase";

function BarraLateral({ usuario, pagina, ir, alSalir }) {
    const esAdmin = usuario.rol === "Administrador";
    const activa = pagina === "detalle" ? "galeria" : pagina;

    function enlace(opcion) {
        return (
            <button
                key={opcion.pagina}
                type="button"
                onClick={() => ir(opcion.pagina)}
                className={
                    "flex h-11 cursor-pointer items-center gap-3 rounded-[10px] px-3.5 text-left " +
                    (opcion.pagina === activa
                        ? "bg-vino font-bold text-dorado-claro"
                        : "text-white/75 hover:bg-dorado-claro/10")
                }
            >
                <opcion.icono size={20} className={opcion.pagina === activa ? "text-dorado-claro" : "text-white"} />
                {opcion.texto}
            </button>
        );
    }

    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-1 overflow-y-auto bg-vino-oscuro px-5 pt-7 pb-5 md:flex">
            <div className="flex items-center gap-2.5">
                <LogoFlor size={30} clase="text-dorado-claro" />
                <span className="font-titulo text-[26px] text-dorado-claro">Muralia</span>
            </div>
            <p className="text-xs text-dorado-claro/70">Galería Cloud Segura</p>

            <p className={TITULO_MENU}>Menú</p>
            {MENU.map((opcion) => enlace(opcion))}

            {esAdmin && <p className={TITULO_MENU}>Administración</p>}
            {esAdmin && ADMINISTRACION.map((opcion) => enlace(opcion))}

            <div className="mt-auto flex items-center gap-2.5 border-t border-dorado-claro/15 pt-3.5">
                <Avatar usuario={usuario} />
                <div className="flex-1">
                    <p className="font-bold text-white">{usuario.nombre}</p>
                    {esAdmin && <p className="text-xs text-dorado-claro/70">{usuario.rol}</p>}
                </div>
                <button type="button" title="Cerrar sesión" onClick={alSalir} className="cursor-pointer text-white">
                    <LuLogOut size={20} />
                </button>
            </div>
        </aside>
    );
}

export default BarraLateral;
