import { esAdministrador, iniciales, usuarioActual } from "../servicios/api.js";

// Menú lateral de la pantalla de registro (tiene su propio diseño desde el Avance 2)
function BarraLateralRegistro() {
    const usuario = usuarioActual();
    const esAdmin = esAdministrador();

    return (
        <aside class="lateral">
            <header class="logo">
                <img src="assets/flor.svg" alt="Flor de Muralia" />
                <span>Muralia</span>
            </header>
            <small class="logo-subtitulo">Galería Cloud Segura</small>
            <nav class="menu">
                <p class="menu-titulo">Menú</p>
                <a href="../02-galeria-principal/index.html" class="menu-enlace">
                    <img class="icono" src="assets/galeria.svg" alt="" />
                    Galería
                </a>
                <a href="../06-mis-imagenes/index.html" class="menu-enlace">
                    <img class="icono" src="assets/mis-imagenes.svg" alt="" />
                    Mis imágenes
                </a>
                <a href="../07-favoritos/index.html" class="menu-enlace">
                    <img class="icono" src="assets/favoritos.svg" alt="" />
                    Favoritos
                </a>
                <a href="../09-guardados/index.html" class="menu-enlace">
                    <img class="icono" src="assets/guardados.svg" alt="" />
                    Guardados
                </a>
                {esAdmin && <p class="menu-titulo">Administración</p>}
                {esAdmin && (
                    <a href="../05-gestion-usuarios/index.html" class="menu-enlace">
                        <img class="icono" src="assets/usuarios.svg" alt="" />
                        Usuarios
                    </a>
                )}
                {esAdmin && (
                    <a href="../08-seguridad/index.html" class="menu-enlace">
                        <img class="icono" src="assets/seguridad.svg" alt="" />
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
                    <img class="icono" src="assets/salir.svg" alt="" />
                </a>
            </footer>
        </aside>
    );
}

export default BarraLateralRegistro;
