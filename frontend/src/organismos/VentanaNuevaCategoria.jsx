import { useState } from "react";
import Boton from "../atoms/Boton";
import CampoTexto from "../moleculas/CampoTexto";
import Ventana from "../moleculas/Ventana";
import { SIN_CONEXION, enviar, textoDelError } from "../api";

// Solo para el administrador: crea una categoría y avisa a la página con alCreada
function VentanaNuevaCategoria({ alCreada, alCerrar }) {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [aviso, setAviso] = useState("");

    function guardar() {
        if (nombre.trim().length < 2) {
            setAviso("El nombre debe tener al menos 2 caracteres.");
            return;
        }
        enviar("POST", "/categorias", { nombre: nombre.trim(), descripcion: descripcion.trim() })
            .then((res) => res.json())
            .then((categoria) => {
                if (categoria.detail) {
                    setAviso(textoDelError(categoria));
                    return;
                }
                alCreada(categoria);
            })
            .catch(() => setAviso(SIN_CONEXION));
    }

    return (
        <Ventana titulo="Nueva categoría" alCerrar={alCerrar} alEnviar={guardar}>
            <CampoTexto id="nombre-categoria" etiqueta="Nombre *" maxLength="60" valor={nombre} alCambiar={setNombre} />
            <CampoTexto
                id="descripcion-categoria"
                etiqueta="Descripción"
                valor={descripcion}
                alCambiar={setDescripcion}
            />
            <p className="text-[13px] text-red-700">{aviso}</p>
            <div className="grid grid-cols-2 gap-3">
                <Boton color="blanco" onClick={alCerrar}>
                    Cancelar
                </Boton>
                <Boton tipo="submit">Guardar</Boton>
            </div>
        </Ventana>
    );
}

export default VentanaNuevaCategoria;
