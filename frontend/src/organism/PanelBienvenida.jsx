import { LuCloud, LuLock, LuShield } from "react-icons/lu";
import LogoFlor from "../atoms/LogoFlor";

function PanelBienvenida() {
    return (
        <section className="presentacion">
            <header className="logo">
                <LogoFlor size={30} color="var(--uide-dorado-claro)" />
                <span>Muralia</span>
            </header>
            <div className="mensaje">
                <p className="etiqueta">EST. 2026</p>
                <h1>
                    Tu galería,
                    <br />
                    segura en la nube.
                </h1>
                <p className="descripcion solo-grande">
                    Organiza, comparte y protege tus imágenes con Galería Cloud Segura. Acceso controlado por roles y
                    almacenamiento en AWS.
                </p>
                <p className="descripcion solo-movil">Accede para ver y gestionar tus imágenes.</p>
            </div>
            <footer className="caracteristicas">
                <p>
                    <LuShield size={18} color="var(--uide-dorado-claro)" />
                    Acceso por roles (Administrador · Editor · Usuario)
                </p>
                <p>
                    <LuCloud size={18} color="var(--uide-dorado-claro)" />
                    Imágenes almacenadas en AWS S3
                </p>
                <p>
                    <LuLock size={18} color="var(--uide-dorado-claro)" />
                    Conexión cifrada (HTTPS)
                </p>
            </footer>
        </section>
    );
}

export default PanelBienvenida;
