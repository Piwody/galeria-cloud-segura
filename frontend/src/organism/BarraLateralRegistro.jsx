import { LuBookmark, LuHeart, LuImage, LuLayoutGrid, LuLogOut, LuShieldCheck, LuUsers } from "react-icons/lu";
import { esAdministrador, iniciales, usuarioActual } from "../servicios/api";
import LogoFlor from "../atoms/LogoFlor";

function BarraLateralRegistro() {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <aside class="lateral">
            <header class="logo">
                <LogoFlor size={30} color="#FFEFB3" />
                <span>Muralia</span>
            </header>
            <small class="logo-subtitulo">Galería Cloud Segura</small>
            <nav class="menu">
                <p class="menu-titulo">Menú</p>
                <a href="../02-galeria-principal/index.html" class="menu-enlace">
                    <LuLayoutGrid class="icono" color="white" />
                    Galería
                </a>
                <a href="../06-mis-imagenes/index.html" class="menu-enlace">
                    <LuImage class="icono" color="white" />
                    Mis imágenes
                </a>
                <a href="../07-favoritos/index.html" class="menu-enlace">
                    <LuHeart class="icono" color="white" />
                    Favoritos
                </a>
                <a href="../09-guardados/index.html" class="menu-enlace">
                    <LuBookmark class="icono" color="white" />
                    Guardados
                </a>
                {esAdmin && <p class="menu-titulo">Administración</p>}
                {esAdmin && (
                    <a href="../05-gestion-usuarios/index.html" class="menu-enlace">
                        <LuUsers class="icono" color="white" />
                        Usuarios
                    </a>
                )}
                {esAdmin && (
                    <a href="../08-seguridad/index.html" class="menu-enlace">
                        <LuShieldCheck class="icono" color="white" />
                        Seguridad
                    </a>
                )}
            </nav>
            <footer class="usuario">
                <span class="avatar">{iniciales(usuario.nombre)}</span>
                <div class="usuario-datos">
                    <strong>{usuario.nombre}</strong>
                    {esAdmin && <small>{usuario.rol}</small>}
                </div>
                <a href="../01-inicio-sesion/index.html" class="salir" aria-label="Cerrar sesión">
                    <LuLogOut class="icono" color="white" />
                </a>
            </footer>
        </aside>
    );
}

export default BarraLateralRegistro;
