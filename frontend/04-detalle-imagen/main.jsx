import { createRoot } from "react-dom/client";
import "./estilos.css";
import DetalleImagen from "../src/paginas/DetalleImagen.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(<DetalleImagen />);
}
