import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import GaleriaPrincipal from "../src/pages/GaleriaPrincipal";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <GaleriaPrincipal />
        </StrictMode>,
    );
}
