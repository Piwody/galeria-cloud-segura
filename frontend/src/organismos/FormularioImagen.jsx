import { LuCheck, LuGlobe, LuLock, LuTag } from "react-icons/lu";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";

const VISIBILIDADES = [
    { valor: "Pública", icono: LuGlobe },
    { valor: "Privada", icono: LuLock },
];

const CAJA =
    "w-full rounded-xl border border-linea bg-white px-3.5 outline-none placeholder:text-gris focus:border-2 focus:border-dorado";

function FormularioImagen({
    datos,
    cambiarDato,
    categorias,
    esAdmin,
    alNuevaCategoria,
    mensaje,
    enviando,
    editando,
    alCancelar,
}) {
    return (
        <section className="flex flex-col gap-5 md:rounded-[20px] md:border md:border-linea md:bg-white md:p-7">
            <h2 className="hidden font-titulo text-xl font-medium md:block">2. Información de la imagen</h2>
            <CampoTexto
                id="titulo"
                etiqueta="Título o nombre *"
                placeholder="Ej. Atardecer en la costa"
                maxLength="120"
                valor={datos.titulo}
                alCambiar={(valor) => cambiarDato("titulo", valor)}
            />
            <div className="flex flex-col gap-1.5">
                <label htmlFor="categoria" className="text-[13px] font-bold">
                    Categoría *
                </label>
                <div className="relative">
                    <LuTag size={18} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-gris" />
                    <select
                        id="categoria"
                        value={datos.categoria_id}
                        onChange={(e) => cambiarDato("categoria_id", e.target.value)}
                        className={CAJA + " h-12 pl-10 text-vino-oscuro"}
                    >
                        <option value="">
                            {categorias.length === 0 ? "Cargando categorías…" : "Elige una categoría"}
                        </option>
                        {categorias.map((categoria) => (
                            <option key={categoria.id} value={String(categoria.id)}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                </div>
                {esAdmin && (
                    <button
                        type="button"
                        onClick={alNuevaCategoria}
                        className="cursor-pointer self-start text-xs font-bold text-vino"
                    >
                        + Nueva categoría
                    </button>
                )}
            </div>
            <div className="flex flex-col gap-1.5">
                <label htmlFor="descripcion" className="text-[13px] font-bold">
                    Descripción
                </label>
                <textarea
                    id="descripcion"
                    maxLength="500"
                    placeholder="Describe tu imagen"
                    value={datos.descripcion}
                    onChange={(e) => cambiarDato("descripcion", e.target.value)}
                    className={CAJA + " h-24 py-3 md:h-[104px]"}
                ></textarea>
                <p className="hidden text-xs text-gris md:block">{datos.descripcion.length + " / 500 caracteres"}</p>
            </div>
            <div className="flex flex-col gap-1.5">
                <p className="text-[13px] font-bold">Visibilidad</p>
                <div className="grid grid-cols-2 gap-1 rounded-xl border border-linea bg-white p-1">
                    {VISIBILIDADES.map((opcion) => (
                        <button
                            key={opcion.valor}
                            type="button"
                            onClick={() => cambiarDato("visibilidad", opcion.valor)}
                            className={
                                "flex cursor-pointer items-center justify-center gap-2 rounded-[10px] py-2.5 text-[13px] font-bold " +
                                (datos.visibilidad === opcion.valor ? "bg-vino-oscuro text-dorado-claro" : "text-gris")
                            }
                        >
                            <opcion.icono size={16} />
                            {opcion.valor}
                        </button>
                    ))}
                </div>
            </div>
            <p role="alert" className={"text-[13px] " + (mensaje.exito ? "text-green-700" : "text-red-700")}>
                {mensaje.texto}
            </p>
            <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t border-linea bg-white p-4 md:static md:mt-auto md:border-0 md:p-0">
                <Boton color="blanco" onClick={alCancelar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit" disabled={enviando}>
                    <LuCheck size={18} />
                    {editando && (enviando ? "Guardando…" : "Guardar cambios")}
                    {!editando && (enviando ? "Registrando…" : "Registrar imagen")}
                </Boton>
            </div>
        </section>
    );
}

export default FormularioImagen;
