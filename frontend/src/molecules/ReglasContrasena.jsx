import { REGLAS_CONTRASENA } from "../servicios/validaciones";

function ReglasContrasena({ contrasena }) {
    return (
        <ul className="requisitos" id="requisitos-contrasena">
            {REGLAS_CONTRASENA.map((regla) => (
                <li key={regla.clave} className={regla.cumple(contrasena) ? "cumple" : ""}>
                    {regla.texto}
                </li>
            ))}
        </ul>
    );
}

export default ReglasContrasena;
