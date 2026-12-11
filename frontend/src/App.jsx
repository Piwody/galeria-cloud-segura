import { useState } from "react";
import BarraLateral from "./organismos/BarraLateral";
import BarraPestanas from "./organismos/BarraPestanas";
import LoginPage from "./pages/LoginPage";
import GaleriaPage from "./pages/GaleriaPage";
import RegistroPage from "./pages/RegistroPage";
import DetallePage from "./pages/DetallePage";
import ColeccionPage from "./pages/ColeccionPage";
import UsuariosPage from "./pages/UsuariosPage";
import SeguridadPage from "./pages/SeguridadPage";
import { borrarSesion, usuarioGuardado } from "./api";

// Páginas que muestran la barra de pestañas en el celular
const CON_PESTANAS = ["galeria", "mis-imagenes", "favoritos", "guardados", "usuarios", "seguridad"];

function App() {
    const [usuario, setUsuario] = useState(usuarioGuardado());
    const [pagina, setPagina] = useState("galeria");
    const [imagenId, setImagenId] = useState(null);
    const [aviso, setAviso] = useState("");

    // Cambia de página; id es la imagen que se abre o edita, y aviso un mensaje para la galería
    function ir(nueva, id = null, texto = "") {
        setPagina(nueva);
        setImagenId(id);
        setAviso(texto);
        window.scrollTo(0, 0);
    }

    function ingresar(datos, recordar) {
        borrarSesion();
        if (recordar) {
            localStorage.setItem("muralia_usuario", JSON.stringify(datos));
        } else {
            sessionStorage.setItem("muralia_usuario", JSON.stringify(datos));
        }
        setUsuario(datos);
        ir("galeria");
    }

    function salir() {
        borrarSesion();
        setUsuario(null);
    }

    if (!usuario) {
        return <LoginPage alIngresar={ingresar} />;
    }

    const esAdmin = usuario.rol === "Administrador";

    return (
        <div className="min-h-screen md:flex">
            <BarraLateral usuario={usuario} pagina={pagina} ir={ir} alSalir={salir} />

            <main className="flex min-w-0 flex-1 flex-col gap-4 px-4 pt-6 pb-28 md:gap-6 md:px-10 md:py-8">
                {pagina === "galeria" && <GaleriaPage usuario={usuario} ir={ir} aviso={aviso} alSalir={salir} />}
                {pagina === "registro" && <RegistroPage usuario={usuario} ir={ir} />}
                {pagina === "editar" && <RegistroPage usuario={usuario} ir={ir} imagenId={imagenId} />}
                {pagina === "detalle" && <DetallePage key={imagenId} usuario={usuario} ir={ir} imagenId={imagenId} />}
                {pagina === "mis-imagenes" && (
                    <ColeccionPage key="mis" tipo="mis-imagenes" usuario={usuario} ir={ir} alSalir={salir} />
                )}
                {pagina === "favoritos" && (
                    <ColeccionPage key="fav" tipo="favoritos" usuario={usuario} ir={ir} alSalir={salir} />
                )}
                {pagina === "guardados" && (
                    <ColeccionPage key="gua" tipo="guardados" usuario={usuario} ir={ir} alSalir={salir} />
                )}
                {pagina === "usuarios" && esAdmin && <UsuariosPage />}
                {pagina === "seguridad" && esAdmin && <SeguridadPage />}
            </main>

            {CON_PESTANAS.includes(pagina) && <BarraPestanas pagina={pagina} ir={ir} />}
        </div>
    );
}

export default App;
