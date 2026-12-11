import { REGLAS_CONTRASENA } from "../validaciones";

// Lista de requisitos de la contraseña: se ponen en verde cuando se cumplen
function ReglasContrasena({ contrasena }) {
    return (
        <ul className="flex flex-col gap-0.5 text-xs">
            {REGLAS_CONTRASENA.map((regla) => (
                <li key={regla.clave} className={regla.cumple(contrasena) ? "text-green-700" : "text-gris"}>
                    {(regla.cumple(contrasena) ? "✓ " : "• ") + regla.texto}
                </li>
            ))}
        </ul>
    );
}

export default ReglasContrasena;
