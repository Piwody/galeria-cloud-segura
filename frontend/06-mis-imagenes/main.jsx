import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import Coleccion from "../src/pages/Coleccion";
import { protegerPagina } from "../src/servicios/api";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <Coleccion tipo="mis-imagenes" />
        </StrictMode>,
    );
}
