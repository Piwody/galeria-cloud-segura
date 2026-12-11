function ListaSeguridadMovil({ roles, actividad }) {
    const rolesMovil = roles.slice().reverse();

    return (
        <section className="lista solo-movil">
            <h2 className="sobretitulo">Roles y permisos</h2>
            {rolesMovil.map((fila) => (
                <div className="usuario" key={fila.rol}>
                    <div className="usuario-datos">
                        <span className={"insignia " + fila.insignia}>{fila.rol}</span>
                        <p className="persona-correo">{fila.resumen}</p>
                    </div>
                </div>
            ))}

            <h2 className="sobretitulo">Actividad reciente</h2>
            {actividad.map((registro) => (
                <div className="usuario" key={registro.nombre}>
                    <span className={"avatar " + registro.color}>{registro.iniciales}</span>
                    <div className="usuario-datos">
                        <p className="persona-nombre">{registro.nombre}</p>
                        <p className="persona-correo">{registro.accion + " · " + registro.fecha}</p>
                    </div>
                </div>
            ))}
        </section>
    );
}

export default ListaSeguridadMovil;
