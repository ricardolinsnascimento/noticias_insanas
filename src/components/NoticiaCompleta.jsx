
const NoticiaCompleta = ({ noticia, aoVoltar }) => {
    const urlImagem = noticia.imagem.startsWith('http')
        ? noticia.imagem
        : `https://ricardolinsnascimento.github.io/noticias_dourados/imagens/${noticia.imagem}`;

    return (
        <article className="noticia-completa">
            <button onClick={aoVoltar}>
                ← Voltar às notícias
            </button>

            <img
                src={urlImagem}
                alt={noticia.titulo}
            />

            <h2>{noticia.titulo}</h2>

            <p className="metadados">
                Por {noticia.autor} | {noticia.data_noticia}
            </p>

            <div className="texto-noticia">
                {noticia.noticia}
            </div>
        </article>
    );
};

export default NoticiaCompleta;
