import Insignia from "../atoms/Insignia";

const COLOR_ROL = { Administrador: "vino", Editor: "dorado", Usuario: "gris" };
const COLOR_ESTADO = { Activo: "vino", Inactivo: "gris", Suspendido: "azul" };

// tipo: "rol" o "estado"
function InsigniasUsuario({ usuario, tipo }) {
    if (tipo === "rol") {
        return <Insignia color={COLOR_ROL[usuario.rol]}>{usuario.rol}</Insignia>;
    }
    return (
        <Insignia color={COLOR_ESTADO[usuario.estado]} punto>
            {usuario.estado}
        </Insignia>
    );
}

export default InsigniasUsuario;
