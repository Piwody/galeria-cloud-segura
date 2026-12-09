import { createRoot } from "react-dom/client";
import "./estilos.css";
import GestionUsuarios from "../src/paginas/GestionUsuarios.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(true)) {
    createRoot(document.getElementById("root")).render(<GestionUsuarios />);
}
