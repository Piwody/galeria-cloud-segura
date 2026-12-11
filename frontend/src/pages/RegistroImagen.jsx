import { useEffect, useState } from "react";
import BarraLateralRegistro from "../organism/BarraLateralRegistro";
import EncabezadoRegistro from "../organism/EncabezadoRegistro";
import FormularioImagen from "../organism/FormularioImagen";
import VentanaNuevaCategoria from "../organism/VentanaNuevaCategoria";
import ZonaSubida from "../organism/ZonaSubida";
import {
    API_URL,
    SIN_CONEXION,
    USUARIO_ACTUAL,
    cerrarVentana,
    idDeLaDireccion,
    revisarRespuesta,
    textoDelError,
    token,
} from "../servicios/api";
import { tamanoLegible, validarImagen } from "../servicios/validaciones";

function RegistroImagen() {
    const idEditar = idDeLaDireccion();
    const editando = Boolean(idEditar);
    const [categorias, setCategorias] = useState([]);
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [datos, setDatos] = useState({ titulo: "", categoria_id: "", descripcion: "", visibilidad: "Pública" });
    const [archivo, setArchivo] = useState(null);
    const [vista, setVista] = useState({ url: "", nombre: "", tamano: "" });
    const [estado, setEstado] = useState({ texto: "Lista para subir", avance: "100%" });
    const [mensaje, setMensaje] = useState({ texto: "", exito: false });
    const [enviando, setEnviando] = useState(false);
    const [nuevaCategoria, setNuevaCategoria] = useState({ nombre: "", descripcion: "" });
    const [avisoCategoria, setAvisoCategoria] = useState("");

    function cargarCategorias(seleccionada) {
        setCargandoCategorias(true);
        fetch(API_URL + "/categorias", { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    setMensaje({ texto: textoDelError(data), exito: false });
                    return;
                }
                setCategorias(data);
                if (seleccionada) {
                    setDatos((anteriores) => ({ ...anteriores, categoria_id: String(seleccionada) }));
                }
            })
            .catch(() => setMensaje({ texto: SIN_CONEXION, exito: false }))
            .finally(() => setCargandoCategorias(false));
    }

    useEffect(() => {
        if (!idEditar) {
            cargarCategorias(null);
            return;
        }
        fetch(API_URL + "/imagenes/" + idEditar, { headers: { Authorization: "Bearer " + token() } })
            .then((res) => revisarRespuesta(res))
            .then((imagen) => {
                if (imagen.detail) {
                    setMensaje({ texto: textoDelError(imagen), exito: false });
                    return;
                }
                if (imagen.usuario.id !== USUARIO_ACTUAL) {
                    location.replace("../04-detalle-imagen/index.html?id=" + imagen.id);
                    return;
                }
                document.title = "Editar imagen · Muralia";
                setDatos({
                    titulo: imagen.titulo,
                    categoria_id: String(imagen.categoria.id),
                    descripcion: imagen.descripcion,
                    visibilidad: imagen.visibilidad,
                });
                setVista({ url: imagen.url, nombre: imagen.archivo, tamano: imagen.tamano_kb + " KB" });
                setEstado({ texto: "Imagen guardada en el servidor", avance: "100%" });
                cargarCategorias(imagen.categoria.id);
            })
            .catch(() => setMensaje({ texto: SIN_CONEXION, exito: false }));
    }, []);

    function cambiarDato(campo, valor) {
        setDatos({ ...datos, [campo]: valor });
    }

    function elegirArchivo(evento) {
        const elegido = evento.target.files[0];
        if (!elegido) {
            return;
        }
        setArchivo(elegido);
        setVista({ url: URL.createObjectURL(elegido), nombre: elegido.name, tamano: tamanoLegible(elegido.size) });
        setEstado({ texto: "Lista para subir", avance: "100%" });
        setMensaje({ texto: "", exito: false });
    }

    function quitarArchivo() {
        setArchivo(null);
        document.getElementById("archivo").value = "";
    }

    function mostrarError(texto) {
        setMensaje({ texto: texto, exito: false });
        setEnviando(false);
    }

    // Manda los datos del formulario a la API; si sale bien llama a siSaleBien con la respuesta
    function enviarALaApi(metodo, ruta, datosApi, siSaleBien) {
        fetch(API_URL + ruta, {
            method: metodo,
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
            body: JSON.stringify(datosApi),
        })
            .then((res) => revisarRespuesta(res))
            .then((data) => {
                if (data.detail) {
                    mostrarError(textoDelError(data));
                    return;
                }
                siSaleBien(data);
            })
            .catch(() => mostrarError(SIN_CONEXION));
    }

    function enviar(evento) {
        evento.preventDefault();
        const problema = validarImagen(datos, archivo, editando);
        if (problema) {
            setMensaje({ texto: problema, exito: false });
            return;
        }
        setMensaje({ texto: "", exito: false });
        setEnviando(true);

        if (editando) {
            const cambios = {
                titulo: datos.titulo.trim(),
                descripcion: datos.descripcion,
                visibilidad: datos.visibilidad,
                categoria_id: Number(datos.categoria_id),
            };
            enviarALaApi("PUT", "/imagenes/" + idEditar, cambios, (imagen) => {
                location.href = "../04-detalle-imagen/index.html?id=" + imagen.id;
            });
            return;
        }
        pedirPermisoDeSubida();
    }

    // Subida en 3 pasos: la API firma el permiso, el navegador sube a S3 y la API guarda los datos
    function pedirPermisoDeSubida() {
        setEstado({ texto: "Preparando la subida a AWS S3", avance: "20%" });
        const solicitud = {
            tipo: archivo.type,
            tamano: archivo.size,
            categoria_id: Number(datos.categoria_id),
        };
        enviarALaApi("POST", "/imagenes/subida", solicitud, subirAS3);
    }

    function subirAS3(firma) {
        setEstado({ texto: "Subiendo imagen a AWS S3", avance: "50%" });
        const formulario = new FormData();
        for (const campo in firma.campos) {
            formulario.append(campo, firma.campos[campo]);
        }
        formulario.append("file", archivo);

        fetch(firma.url_subida, { method: "POST", body: formulario })
            .then((respuesta) => {
                if (!respuesta.ok) {
                    mostrarError("AWS S3 rechazó la imagen (código " + respuesta.status + ").");
                    return;
                }
                registrarEnLaApi(firma.url_imagen);
            })
            .catch(() => {
                mostrarError("No se pudo conectar con AWS S3. Revisa el CORS del bucket.");
            });
    }

    function registrarEnLaApi(urlImagen) {
        setEstado({ texto: "Guardando en la base de datos", avance: "85%" });
        const imagen = {
            titulo: datos.titulo.trim(),
            descripcion: datos.descripcion,
            visibilidad: datos.visibilidad,
            categoria_id: Number(datos.categoria_id),
            url: urlImagen,
            nombre_archivo: archivo.name,
        };
        enviarALaApi("POST", "/imagenes", imagen, (registrada) => {
            setEstado({ texto: "Imagen registrada", avance: "100%" });
            location.href = "../02-galeria-principal/index.html?nueva=" + registrada.id;
        });
    }

    function guardarCategoria(evento) {
        evento.preventDefault();
        const nombre = nuevaCategoria.nombre.trim();
        if (nombre.length < 2) {
            setAvisoCategoria("El nombre debe tener al menos 2 caracteres.");
            return;
        }
        fetch(API_URL + "/categorias", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
            body: JSON.stringify({ nombre: nombre, descripcion: nuevaCategoria.descripcion.trim() }),
        })
            .then((res) => revisarRespuesta(res))
            .then((categoria) => {
                if (categoria.detail) {
                    setAvisoCategoria(textoDelError(categoria));
                    return;
                }
                cargarCategorias(categoria.id);
                setNuevaCategoria({ nombre: "", descripcion: "" });
                setAvisoCategoria("");
                cerrarVentana();
                setMensaje({ texto: "Categoría «" + categoria.nombre + "» registrada.", exito: true });
            })
            .catch(() => setAvisoCategoria(SIN_CONEXION));
    }

    return (
        <>
            <div className="app">
                <BarraLateralRegistro />
                <main className="principal">
                    <EncabezadoRegistro editando={editando} />
                    <form className="formulario" id="formulario" onSubmit={enviar} noValidate>
                        <ZonaSubida
                            editando={editando}
                            hayArchivo={archivo !== null || editando}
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
                            cargandoCategorias={cargandoCategorias}
                            mensaje={mensaje}
                            enviando={enviando}
                            editando={editando}
                        />
                    </form>
                </main>
            </div>

            <VentanaNuevaCategoria
                nuevaCategoria={nuevaCategoria}
                setNuevaCategoria={setNuevaCategoria}
                aviso={avisoCategoria}
                alGuardar={guardarCategoria}
            />
        </>
    );
}

export default RegistroImagen;
