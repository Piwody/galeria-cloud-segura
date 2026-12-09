import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./estilos.css";
import InicioSesion from "../src/pages/InicioSesion";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <InicioSesion />
    </StrictMode>,
);
