import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import RegistroImagen from "../src/pages/RegistroImagen";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <RegistroImagen />
        </StrictMode>,
    );
}
