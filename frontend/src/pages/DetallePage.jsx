import { useEffect, useState } from "react";
import { LuChevronLeft } from "react-icons/lu";
import Boton from "../atoms/Boton";
import VentanaConfirmar from "../moleculas/VentanaConfirmar";
import DetalleImagen from "../organismos/DetalleImagen";
import VisorImagen from "../organismos/VisorImagen";
import { SIN_CONEXION, pedir, textoDelError } from "../api";

function debeContarVista(id) {
    const vistas = JSON.parse(sessionStorage.getItem("muralia_vistas") || "[]");
    if (vistas.includes(id)) return false;
    sessionStorage.setItem("muralia_vistas", JSON.stringify([...vistas, id]));
    return true;
}

function DetallePage({ usuario, ir, imagenId }) {
    const [imagen, setImagen] = useState(null);
    const [error, setError] = useState("");
    const [delAutor, setDelAutor] = useState([]);
    const [ventana, setVentana] = useState(false);
    const [errorEliminar, setErrorEliminar] = useState("");
    const [descargando, setDescargando] = useState(false);

    useEffect(() => {
        pedir("/imagenes/" + imagenId + "?contar_vista=" + debeContarVista(imagenId))
            .then((res) => res.json())
            .then((data) => {
                if (data.detail) {
                    setError(textoDelError(data));
                    return;
                }
                setImagen(data);
                pedir("/imagenes?usuario_id=" + data.usuario.id)
                    .then((res) => res.json())
                    .then((lista) => setDelAutor(lista.filter((otra) => otra.id !== data.id).slice(0, 4)));
            })
            .catch(() => setError(SIN_CONEXION));
    }, []);

    function guardar() {
        const antes = imagen;
        setImagen({ ...imagen, guardada: !imagen.guardada });
        pedir("/imagenes/" + imagen.id + "/guardar", { method: "POST" })
            .then((res) => res.json())
            .then((data) => setImagen(data.detail ? antes : { ...antes, guardada: data.guardada }))
            .catch(() => setImagen(antes));
    }

    function descargar() {
        setDescargando(true);
        fetch(imagen.url)
            .then((res) => res.blob())
            .then((archivo) => {
                const enlace = document.createElement("a");
                enlace.href = URL.createObjectURL(archivo);
                enlace.download = imagen.archivo || imagen.titulo;
                enlace.click();
            })
            .catch(() => alert("No se pudo descargar la imagen. Revisa tu conexión."))
            .finally(() => setDescargando(false));
    }

    function eliminar() {
        pedir("/imagenes/" + imagen.id, { method: "DELETE" })
            .then((res) =>
                res.ok ? ir("mis-imagenes") : res.json().then((data) => setErrorEliminar(textoDelError(data))),
            )
            .catch(() => setErrorEliminar(SIN_CONEXION));
    }

    const esAutor = imagen !== null && imagen.usuario.id === usuario.id;

    return (
        <>
            <header className="hidden items-center justify-between md:flex">
                <Boton color="blanco" onClick={() => ir("galeria")}>
                    <LuChevronLeft size={18} />
                    Volver
                </Boton>
                <p className="text-xs font-bold">{"Vista como: " + usuario.rol}</p>
            </header>
            <div className="grid gap-5 md:gap-7 lg:grid-cols-[1.4fr_1fr]">
                <VisorImagen imagen={imagen} delAutor={delAutor} ir={ir} />
                <DetalleImagen
                    imagen={imagen}
                    error={error}
                    esAutor={esAutor}
                    descargando={descargando}
                    alCambiar={setImagen}
                    alGuardar={guardar}
                    alDescargar={descargar}
                    alEditar={() => ir("editar", imagen.id)}
                    alEliminar={() => setVentana(true)}
                />
            </div>
            {ventana && (
                <VentanaConfirmar
                    titulo="¿Eliminar imagen?"
                    texto="La imagen se quitará de la galería y se borrará del servidor."
                    error={errorEliminar}
                    textoBoton="Eliminar"
                    alConfirmar={eliminar}
                    alCerrar={() => setVentana(false)}
                />
            )}
        </>
    );
}

export default DetallePage;
