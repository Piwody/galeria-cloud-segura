import { createRoot } from "react-dom/client";
import "./estilos.css";
import Coleccion from "../src/paginas/Coleccion.jsx";
import { protegerPagina } from "../src/servicios/api.js";

if (protegerPagina(false)) {
    createRoot(document.getElementById("root")).render(<Coleccion tipo="mis-imagenes" />);
}
