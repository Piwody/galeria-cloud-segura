import { createRoot } from "react-dom/client";
import "./estilos.css";
import GaleriaPrincipal from "../src/paginas/GaleriaPrincipal.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(<GaleriaPrincipal />);
}
