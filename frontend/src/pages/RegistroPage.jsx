import { useEffect, useState } from "react";
import { LuChevronLeft } from "react-icons/lu";
import BotonIcono from "../atoms/BotonIcono";
import FormularioImagen from "../organismos/FormularioImagen";
import VentanaNuevaCategoria from "../organismos/VentanaNuevaCategoria";
import ZonaSubida from "../organismos/ZonaSubida";
import { SIN_CONEXION, enviar, pedir, subirAS3, textoDelError } from "../api";
import { tamanoLegible, validarImagen } from "../validaciones";

function RegistroPage({ usuario, ir, imagenId }) {
    const editando = Boolean(imagenId);
    const [categorias, setCategorias] = useState([]);
    const [datos, setDatos] = useState({ titulo: "", categoria_id: "", descripcion: "", visibilidad: "Pública" });
    const [archivo, setArchivo] = useState(null);
    const [vista, setVista] = useState({ url: "", nombre: "", tamano: "" });
    const [estado, setEstado] = useState({ texto: "Lista para subir", avance: "100%" });
    const [mensaje, setMensaje] = useState({ texto: "", exito: false });
    const [enviando, setEnviando] = useState(false);
    const [ventana, setVentana] = useState(false);

    useEffect(() => {
        pedir("/categorias")
            .then((res) => res.json())
            .then((data) => {
                if (!data.detail) setCategorias(data);
            })
            .catch(() => setMensaje({ texto: SIN_CONEXION, exito: false }));

        if (editando) {
            pedir("/imagenes/" + imagenId)
                .then((res) => res.json())
                .then((imagen) => {
                    if (imagen.usuario.id !== usuario.id) {
                        ir("detalle", imagenId);
                        return;
                    }
                    setDatos({
                        titulo: imagen.titulo,
                        categoria_id: String(imagen.categoria.id),
                        descripcion: imagen.descripcion,
                        visibilidad: imagen.visibilidad,
                    });
                    setVista({ url: imagen.url, nombre: imagen.archivo, tamano: imagen.tamano_kb + " KB" });
                    setEstado({ texto: "Imagen guardada en el servidor", avance: "100%" });
                })
                .catch(() => setMensaje({ texto: SIN_CONEXION, exito: false }));
        }
    }, []);

    function cambiarDato(campo, valor) {
        setDatos({ ...datos, [campo]: valor });
    }

    function elegirArchivo(evento) {
        const elegido = evento.target.files[0];
        if (elegido) {
            setArchivo(elegido);
            setVista({ url: URL.createObjectURL(elegido), nombre: elegido.name, tamano: tamanoLegible(elegido.size) });
            setMensaje({ texto: "", exito: false });
        }
    }

    function quitarArchivo() {
        setArchivo(null);
        setVista({ url: "", nombre: "", tamano: "" });
    }

    function categoriaCreada(categoria) {
        setCategorias([...categorias, categoria]);
        cambiarDato("categoria_id", String(categoria.id));
        setVentana(false);
        setMensaje({ texto: "Categoría «" + categoria.nombre + "» registrada.", exito: true });
    }

    function mostrarError(texto) {
        setMensaje({ texto: texto, exito: false });
        setEnviando(false);
    }

    function registrar(evento) {
        evento.preventDefault();
        const problema = validarImagen(datos, archivo, editando);
        if (problema) {
            setMensaje({ texto: problema, exito: false });
            return;
        }
        setEnviando(true);
        const informacion = { ...datos, titulo: datos.titulo.trim(), categoria_id: Number(datos.categoria_id) };

        if (editando) {
            enviar("PUT", "/imagenes/" + imagenId, informacion)
                .then((res) => res.json())
                .then((data) => (data.detail ? mostrarError(textoDelError(data)) : ir("detalle", imagenId)))
                .catch(() => mostrarError(SIN_CONEXION));
            return;
        }

        setEstado({ texto: "Preparando la subida a AWS S3", avance: "20%" });
        enviar("POST", "/imagenes/subida", {
            tipo: archivo.type,
            tamano: archivo.size,
            categoria_id: informacion.categoria_id,
        })
            .then((res) => res.json())
            .then((firma) => (firma.detail ? mostrarError(textoDelError(firma)) : subirArchivo(firma, informacion)))
            .catch(() => mostrarError(SIN_CONEXION));
    }

    function subirArchivo(firma, informacion) {
        setEstado({ texto: "Subiendo imagen a AWS S3", avance: "50%" });
        subirAS3(firma, archivo)
            .then((res) => {
                if (!res.ok) {
                    mostrarError("AWS S3 rechazó la imagen (código " + res.status + ").");
                    return;
                }
                setEstado({ texto: "Guardando en la base de datos", avance: "85%" });
                enviar("POST", "/imagenes", { ...informacion, url: firma.url_imagen, nombre_archivo: archivo.name })
                    .then((res) => res.json())
                    .then((data) =>
                        data.detail
                            ? mostrarError(textoDelError(data))
                            : ir("galeria", null, "Imagen registrada. Ya aparece en la galería."),
                    )
                    .catch(() => mostrarError(SIN_CONEXION));
            })
            .catch(() => mostrarError("No se pudo conectar con AWS S3. Revisa el CORS del bucket."));
    }

    return (
        <>
            <header className="flex items-center gap-3">
                <BotonIcono titulo="Volver" onClick={() => ir("galeria")}>
                    <LuChevronLeft size={18} />
                </BotonIcono>
                <div>
                    <h1 className="font-titulo text-[28px] leading-tight md:text-4xl">
                        {editando ? "Editar imagen" : "Registrar nueva imagen"}
                    </h1>
                    <p className="hidden text-gris md:block">
                        Completa la información para publicar tu imagen en la galería.
                    </p>
                </div>
            </header>
            <form onSubmit={registrar} noValidate className="grid gap-5 md:grid-cols-[1.2fr_1fr] md:gap-6">
                <ZonaSubida
                    editando={editando}
                    vista={vista}
                    estado={estado}
                    enviando={enviando}
                    alElegir={elegirArchivo}
                    alQuitar={quitarArchivo}
                />
                <FormularioImagen
                    datos={datos}
                    cambiarDato={cambiarDato}
                    categorias={categorias}
                    esAdmin={usuario.rol === "Administrador"}
                    alNuevaCategoria={() => setVentana(true)}
                    mensaje={mensaje}
                    enviando={enviando}
                    editando={editando}
                    alCancelar={() => ir("galeria")}
                />
            </form>
            {ventana && <VentanaNuevaCategoria alCreada={categoriaCreada} alCerrar={() => setVentana(false)} />}
        </>
    );
}

export default RegistroPage;
