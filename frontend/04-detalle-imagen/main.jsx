import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import DetalleImagen from "../src/pages/DetalleImagen";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <DetalleImagen />
        </StrictMode>,
    );
}
