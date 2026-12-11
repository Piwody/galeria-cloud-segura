import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

function EncabezadoRegistro({ editando }) {
    return (
        <>
            <nav className="migas" aria-label="Ruta de navegación">
                <a href="../02-galeria-principal/index.html">Galería</a>
                <LuChevronRight className="icono" color="var(--uide-gris)" />
                <strong>{editando ? "Editar imagen" : "Subir imagen"}</strong>
            </nav>
            <header className="encabezado">
                <a href="../02-galeria-principal/index.html" className="volver" aria-label="Volver a la galería">
                    <LuChevronLeft className="icono" color="var(--uide-vino-oscuro)" />
                </a>
                <div>
                    {editando ? (
                        <h1 id="titulo-pagina">Editar imagen</h1>
                    ) : (
                        <h1 id="titulo-pagina">
                            <span className="solo-movil">Registrar imagen</span>
                            <span className="solo-grande">Registrar nueva imagen</span>
                        </h1>
                    )}
                    <p className="descripcion">Completa la información para publicar tu imagen en la galería.</p>
                </div>
            </header>
        </>
    );
}

export default EncabezadoRegistro;
