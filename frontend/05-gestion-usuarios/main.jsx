import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import GestionUsuarios from "../src/pages/GestionUsuarios";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(true)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <GestionUsuarios />
        </StrictMode>,
    );
}
