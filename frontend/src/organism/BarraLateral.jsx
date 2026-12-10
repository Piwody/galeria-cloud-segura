import { LuBookmark, LuHeart, LuImage, LuLayoutGrid, LuLogOut, LuShieldCheck, LuUsers } from "react-icons/lu";
import Avatar from "../atoms/Avatar";
import { esAdministrador, usuarioActual } from "../servicios/api";
import LogoFlor from "../atoms/LogoFlor";

const MENU = [
    {
        clave: "galeria",
        texto: "Galería",
        icono: LuLayoutGrid,
        enlace: "../02-galeria-principal/index.html",
    },
    {
        clave: "mis-imagenes",
        texto: "Mis imágenes",
        icono: LuImage,
        enlace: "../06-mis-imagenes/index.html",
    },
    {
        clave: "favoritos",
        texto: "Favoritos",
        icono: LuHeart,
        enlace: "../07-favoritos/index.html",
    },
    {
        clave: "guardados",
        texto: "Guardados",
        icono: LuBookmark,
        enlace: "../09-guardados/index.html",
    },
];

const ADMINISTRACION = [
    {
        clave: "usuarios",
        texto: "Usuarios",
        icono: LuUsers,
        enlace: "../05-gestion-usuarios/index.html",
    },
    {
        clave: "seguridad",
        texto: "Seguridad",
        icono: LuShieldCheck,
        enlace: "../08-seguridad/index.html",
    },
];

function enlaces(lista, activo) {
    return lista.map((opcion) => (
        <a key={opcion.clave} href={opcion.enlace} class={opcion.clave === activo ? "menu-item activo" : "menu-item"}>
            <opcion.icono size={20} color={opcion.clave === activo ? "#FFEFB3" : "white"} />
            {opcion.texto}
        </a>
    ));
}

function BarraLateral({ activo }) {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <aside class="barra-lateral solo-escritorio">
            <div class="logo">
                <LogoFlor size={30} color="#FFEFB3" />
                <span class="logo-texto">Muralia</span>
            </div>
            <p class="logo-subtitulo">Galería Cloud Segura</p>

            <p class="menu-titulo">Menú</p>
            <nav class="menu">{enlaces(MENU, activo)}</nav>

            {esAdmin && <p class="menu-titulo menu-titulo-admin">Administración</p>}
            {esAdmin && <nav class="menu">{enlaces(ADMINISTRACION, activo)}</nav>}

            <div class="usuario-actual">
                <Avatar usuario={usuario} />
                <div class="usuario-actual-datos">
                    <p class="usuario-actual-nombre">{usuario.nombre}</p>
                    {esAdmin && <p class="usuario-actual-rol">{usuario.rol}</p>}
                </div>
                <a href="../01-inicio-sesion/index.html" class="salir">
                    <LuLogOut size={20} color="white" title="Cerrar sesión" />
                </a>
            </div>
        </aside>
    );
}

export default BarraLateral;
