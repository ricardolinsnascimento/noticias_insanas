
const BuscaNoticias = ({ busca, setBusca }) => {
    return (
        <section className="busca-noticias">
            <label htmlFor="campo-busca">
                Buscar notícias
            </label>

            <input
                id="campo-busca"
                type="search"
                placeholder="Digite um título, palavra-chave ou autor..."
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
            />
        </section>
    );
};

export default BuscaNoticias;
