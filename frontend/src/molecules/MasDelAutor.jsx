function MasDelAutor({ imagen, delAutor }) {
    return (
        <div className="mas-del-autor solo-escritorio" id="mas-del-autor">
            <p id="mas-del-autor-titulo">{delAutor.length > 0 ? "Más de " + imagen.usuario.nombre : ""}</p>
            {delAutor.map((otra) => (
                <a key={otra.id} className="miniatura" href={"index.html?id=" + otra.id} title={otra.titulo}>
                    <img src={otra.url} alt={otra.titulo} width="56" height="56" />
                </a>
            ))}
        </div>
    );
}

export default MasDelAutor;
