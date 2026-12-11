import { LuCloud, LuLock, LuShield } from "react-icons/lu";
import LogoFlor from "../atoms/LogoFlor";

const CARACTERISTICAS = [
    { texto: "Acceso por roles (Administrador · Editor · Usuario)", icono: LuShield },
    { texto: "Imágenes almacenadas en AWS S3", icono: LuCloud },
    { texto: "Conexión cifrada (HTTPS)", icono: LuLock },
];

function PanelBienvenida() {
    return (
        <section className="flex flex-col gap-8 bg-vino-oscuro px-7 pt-7 pb-16 text-dorado-claro md:h-screen md:w-[45%] md:justify-between md:px-16 md:py-14">
            <div className="flex items-center gap-2.5">
                <LogoFlor size={30} clase="text-dorado-claro" />
                <span className="font-titulo text-[26px]">Muralia</span>
            </div>
            <div>
                <p className="mb-4 hidden text-[11px] font-bold tracking-[1.3px] md:block">EST. 2026</p>
                <h1 className="font-titulo text-[34px] leading-tight md:text-[52px]">
                    Tu galería,
                    <br />
                    segura en la nube.
                </h1>
                <p className="mt-3 text-white/80 md:max-w-md md:text-base">
                    <span className="md:hidden">Accede para ver y gestionar tus imágenes.</span>
                    <span className="hidden md:inline">
                        Organiza, comparte y protege tus imágenes con Galería Cloud Segura. Acceso controlado por roles
                        y almacenamiento en AWS.
                    </span>
                </p>
            </div>
            <ul className="hidden flex-col gap-4 md:flex">
                {CARACTERISTICAS.map((caracteristica) => (
                    <li key={caracteristica.texto} className="flex items-center gap-3">
                        <caracteristica.icono size={18} />
                        {caracteristica.texto}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default PanelBienvenida;
