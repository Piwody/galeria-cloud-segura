function CategoriaImagen({ categoria }) {
    return (
        <span class="insignia insignia-crema">
            <img src="img/punto-oscuro.svg" alt="" width="6" height="6" />
            <span class="categoria">{categoria}</span>
        </span>
    );
}

export default CategoriaImagen;
