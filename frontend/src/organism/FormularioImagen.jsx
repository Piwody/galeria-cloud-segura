import BotonesRegistro from "../molecules/BotonesRegistro";
import CampoCategoria from "../molecules/CampoCategoria";
import SelectorVisibilidad from "../molecules/SelectorVisibilidad";

function FormularioImagen({ datos, cambiarDato, categorias, cargandoCategorias, mensaje, enviando, editando }) {
    return (
        <section className="paso paso-info">
            <h2>2. Información de la imagen</h2>
            <div className="campo">
                <label htmlFor="titulo">Título o nombre *</label>
                <div className="entrada">
                    <input
                        type="text"
                        id="titulo"
                        name="titulo"
                        placeholder="Ej. Atardecer en la costa"
                        maxLength="120"
                        value={datos.titulo}
                        onChange={(e) => cambiarDato("titulo", e.target.value)}
                    />
                </div>
            </div>
            <CampoCategoria
                valor={datos.categoria_id}
                categorias={categorias}
                cargando={cargandoCategorias}
                alCambiar={(valor) => cambiarDato("categoria_id", valor)}
            />
            <div className="campo">
                <label htmlFor="descripcion">Descripción</label>
                <textarea
                    id="descripcion"
                    name="descripcion"
                    maxLength="500"
                    placeholder="Describe tu imagen"
                    value={datos.descripcion}
                    onChange={(e) => cambiarDato("descripcion", e.target.value)}
                ></textarea>
                <p className="contador" id="contador">
                    {datos.descripcion.length + " / 500 caracteres"}
                </p>
            </div>
            <SelectorVisibilidad valor={datos.visibilidad} alCambiar={(valor) => cambiarDato("visibilidad", valor)} />
            <p className={mensaje.exito ? "mensaje-form exito" : "mensaje-form"} id="mensaje-form" role="alert">
                {mensaje.texto}
            </p>
            <BotonesRegistro editando={editando} enviando={enviando} />
        </section>
    );
}

export default FormularioImagen;
