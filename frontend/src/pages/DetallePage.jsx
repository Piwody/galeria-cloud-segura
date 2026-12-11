import { useEffect, useState } from "react";
import { LuChevronLeft } from "react-icons/lu";
import Boton from "../atoms/Boton";
import AutorImagen from "../moleculas/AutorImagen";
import CabeceraImagen from "../moleculas/CabeceraImagen";
import DatosImagen from "../moleculas/DatosImagen";
import VentanaConfirmar from "../moleculas/VentanaConfirmar";
import BotonesImagen from "../organismos/BotonesImagen";
import VentanaCompartir from "../organismos/VentanaCompartir";
import VisorImagen from "../organismos/VisorImagen";
import { SIN_CONEXION, pedir, textoDelError } from "../api";

// La vista se cuenta solo la primera vez que se abre la imagen en esta pestaña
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
    const [ventana, setVentana] = useState(null); // "compartir", "eliminar" o null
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

    // Baja el archivo desde S3 y lo descarga con su nombre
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
                <VisorImagen
                    imagen={imagen}
                    delAutor={delAutor}
                    ir={ir}
                    alCambiar={setImagen}
                    alGuardar={guardar}
                    alCompartir={() => setVentana("compartir")}
                />
                <section className="flex flex-col gap-5 md:self-start md:rounded-[20px] md:border md:border-linea md:bg-white md:p-7">
                    <CabeceraImagen imagen={imagen} error={error} alCambiar={setImagen} />
                    {imagen && <DatosImagen imagen={imagen} />}
                    {imagen && <AutorImagen imagen={imagen} />}
                    {imagen && (
                        <BotonesImagen
                            imagen={imagen}
                            esAutor={esAutor}
                            descargando={descargando}
                            alDescargar={descargar}
                            alCompartir={() => setVentana("compartir")}
                            alGuardar={guardar}
                            alEditar={() => ir("editar", imagen.id)}
                            alEliminar={() => setVentana("eliminar")}
                        />
                    )}
                </section>
            </div>

            {ventana === "compartir" && <VentanaCompartir imagen={imagen} alCerrar={() => setVentana(null)} />}
            {ventana === "eliminar" && (
                <VentanaConfirmar
                    titulo="¿Eliminar imagen?"
                    texto="La imagen se quitará de la galería y se borrará del servidor."
                    error={errorEliminar}
                    textoBoton="Eliminar"
                    alConfirmar={eliminar}
                    alCerrar={() => setVentana(null)}
                />
            )}
        </>
    );
}

export default DetallePage;
