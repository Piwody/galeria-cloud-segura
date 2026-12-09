import Avatar from "../atoms/Avatar.jsx";
import { esAdministrador, usuarioActual } from "../servicios/api.js";

const MENU = [
    {
        clave: "galeria",
        texto: "Galería",
        icono: "img/galeria.svg",
        enlace: "../02-galeria-principal/index.html",
    },
    {
        clave: "mis-imagenes",
        texto: "Mis imágenes",
        icono: "img/mis-imagenes.svg",
        enlace: "../06-mis-imagenes/index.html",
    },
    {
        clave: "favoritos",
        texto: "Favoritos",
        icono: "img/favoritos.svg",
        enlace: "../07-favoritos/index.html",
    },
    {
        clave: "guardados",
        texto: "Guardados",
        icono: "img/guardados.svg",
        enlace: "../09-guardados/index.html",
    },
];

const ADMINISTRACION = [
    {
        clave: "usuarios",
        texto: "Usuarios",
        icono: "img/usuarios.svg",
        enlace: "../05-gestion-usuarios/index.html",
    },
    {
        clave: "seguridad",
        texto: "Seguridad",
        icono: "img/seguridad.svg",
        enlace: "../08-seguridad/index.html",
    },
];

function enlaces(lista, activo) {
    return lista.map((opcion) => (
        <a key={opcion.clave} href={opcion.enlace} class={opcion.clave === activo ? "menu-item activo" : "menu-item"}>
            <img src={opcion.icono} alt="" width="20" height="20" />
            {opcion.texto}
        </a>
    ));
}

// Menú lateral de escritorio. La sección de Administración solo la ve un Administrador.
function BarraLateral({ activo }) {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <aside class="barra-lateral solo-escritorio">
            <div class="logo">
                <img src="img/flor.svg" alt="" width="30" height="30" />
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
                    <img src="img/salir.svg" alt="Cerrar sesión" width="20" height="20" />
                </a>
            </div>
        </aside>
    );
}

export default BarraLateral;
