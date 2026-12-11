function SelectorRol({ id, valor, alCambiar }) {
    return (
        <div className="campo">
            <label htmlFor={id}>Rol</label>
            <select id={id} name="rol" value={valor} onChange={(e) => alCambiar(e.target.value)}>
                <option>Usuario</option>
                <option>Editor</option>
                <option>Administrador</option>
            </select>
        </div>
    );
}

export default SelectorRol;
