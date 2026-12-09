import { createRoot } from "react-dom/client";
import "./estilos.css";
import RegistroImagen from "../src/paginas/RegistroImagen.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(<RegistroImagen />);
}
