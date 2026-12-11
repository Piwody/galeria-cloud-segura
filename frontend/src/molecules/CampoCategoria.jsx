import { LuTag } from "react-icons/lu";
import { esAdministrador } from "../servicios/api";

function CampoCategoria({ valor, categorias, cargando, alCambiar }) {
    return (
        <div className="campo">
            <label htmlFor="categoria">Categoría *</label>
            <div className="entrada">
                <LuTag className="icono" color="var(--uide-gris)" />
                <select id="categoria" name="categoria_id" value={valor} onChange={(e) => alCambiar(e.target.value)}>
                    <option value="">{cargando ? "Cargando categorías…" : "Elige una categoría"}</option>
                    {categorias.map((categoria) => (
                        <option key={categoria.id} value={String(categoria.id)}>
                            {categoria.nombre}
                        </option>
                    ))}
                </select>
            </div>
            {esAdministrador() && (
                <a href="#nueva-categoria" className="enlace-campo">
                    + Nueva categoría
                </a>
            )}
        </div>
    );
}

export default CampoCategoria;
