function TablaActividad({ actividad }) {
    return (
        <section className="tabla solo-escritorio">
            <h2 className="tabla-titulo">Actividad reciente</h2>
            <table>
                <tbody>
                    <tr>
                        <th>Usuario</th>
                        <th>Acción</th>
                        <th>Fecha</th>
                    </tr>
                    {actividad.map((registro) => (
                        <tr key={registro.nombre}>
                            <td>
                                <div className="persona">
                                    <span className={"avatar " + registro.color}>{registro.iniciales}</span>
                                    <p className="persona-nombre">{registro.nombre}</p>
                                </div>
                            </td>
                            <td>{registro.accion}</td>
                            <td className="acceso">{registro.fecha}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}

export default TablaActividad;
