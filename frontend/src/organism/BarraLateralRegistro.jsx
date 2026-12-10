import { LuBookmark, LuHeart, LuImage, LuLayoutGrid, LuLogOut, LuShieldCheck, LuUsers } from "react-icons/lu";
import { esAdministrador, iniciales, usuarioActual } from "../servicios/api";
import LogoFlor from "../atoms/LogoFlor";

function BarraLateralRegistro() {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <aside className="lateral">
            <header className="logo">
                <LogoFlor size={30} color="var(--uide-dorado-claro)" />
                <span>Muralia</span>
            </header>
            <small className="logo-subtitulo">Galería Cloud Segura</small>
            <nav className="menu">
                <p className="menu-titulo">Menú</p>
                <a href="../02-galeria-principal/index.html" className="menu-enlace">
                    <LuLayoutGrid className="icono" color="white" />
                    Galería
                </a>
                <a href="../06-mis-imagenes/index.html" className="menu-enlace">
                    <LuImage className="icono" color="white" />
                    Mis imágenes
                </a>
                <a href="../07-favoritos/index.html" className="menu-enlace">
                    <LuHeart className="icono" color="white" />
                    Favoritos
                </a>
                <a href="../09-guardados/index.html" className="menu-enlace">
                    <LuBookmark className="icono" color="white" />
                    Guardados
                </a>
                {esAdmin && <p className="menu-titulo">Administración</p>}
                {esAdmin && (
                    <a href="../05-gestion-usuarios/index.html" className="menu-enlace">
                        <LuUsers className="icono" color="white" />
                        Usuarios
                    </a>
                )}
                {esAdmin && (
                    <a href="../08-seguridad/index.html" className="menu-enlace">
                        <LuShieldCheck className="icono" color="white" />
                        Seguridad
                    </a>
                )}
            </nav>
            <footer className="usuario">
                <span className="avatar">{iniciales(usuario.nombre)}</span>
                <div className="usuario-datos">
                    <strong>{usuario.nombre}</strong>
                    {esAdmin && <small>{usuario.rol}</small>}
                </div>
                <a href="../01-inicio-sesion/index.html" className="salir" aria-label="Cerrar sesión">
                    <LuLogOut className="icono" color="white" />
                </a>
            </footer>
        </aside>
    );
}

export default BarraLateralRegistro;
