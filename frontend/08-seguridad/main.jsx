import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import Seguridad from "../src/pages/Seguridad";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(true)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <Seguridad />
        </StrictMode>,
    );
}
