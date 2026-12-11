import Avatar from "../atoms/Avatar";
import Insignia from "../atoms/Insignia";
import { fechaCorta } from "../api";

function AutorImagen({ imagen }) {
    return (
        <div className="md:border-b md:border-linea md:pb-5">
            <h2 className="mb-2.5 hidden text-[11px] font-bold tracking-[1.3px] text-gris uppercase md:block">Autor</h2>
            <div className="flex items-center gap-3 rounded-2xl border border-linea bg-white p-3 md:border-0 md:p-0">
                <Avatar usuario={imagen.usuario} />
                <div className="flex-1">
                    <p className="font-bold">{imagen.usuario.nombre}</p>
                    <p className="text-xs text-gris">
                        <span className="hidden md:inline">{imagen.usuario.correo}</span>
                        <span className="md:hidden">{"Autor · " + fechaCorta(imagen.fecha_registro)}</span>
                    </p>
                </div>
                <Insignia color="vino">{imagen.usuario.rol}</Insignia>
            </div>
        </div>
    );
}

export default AutorImagen;
