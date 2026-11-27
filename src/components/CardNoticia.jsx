
const CardNoticia = ({ noticia, aoAbrir }) => {
    const urlImagem = noticia.imagem.startsWith('http')
        ? noticia.imagem
        : `https://ricardolinsnascimento.github.io/noticias_dourados/imagens/${noticia.imagem}`;

    return (
        <article
            className="card-noticia"
            onClick={aoAbrir}
            onKeyDown={(evento) => {
                if (evento.key === 'Enter') {
                    aoAbrir();
                }
            }}
            tabIndex={0}
            role="button"
        >
            <img
                src={urlImagem}
                alt={noticia.titulo}
            />

            <div className="conteudo-noticia">
                <h2>{noticia.titulo}</h2>
                <p>{noticia.resumo}</p>

                <small>
                    Por {noticia.autor} | {noticia.data_noticia}
                </small>

                <p className="ler-noticia">Ler notícia →</p>
            </div>
        </article>
    );
};

export default CardNoticia;
