import { createRoot } from "react-dom/client";
import "./estilos.css";
import Seguridad from "../src/paginas/Seguridad.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(true)) {
    createRoot(document.getElementById("root")).render(<Seguridad />);
}
