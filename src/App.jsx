
import { useEffect, useState } from 'react';

import Cabecalho from './components/Cabecalho';
import BuscaNoticias from './components/BuscaNoticias';
import CardNoticia from './components/CardNoticia';
import NoticiaCompleta from './components/NoticiaCompleta';
import Rodape from './components/Rodape';

import './App.css';

const URL_NOTICIAS =
    'https://ricardolinsnascimento.github.io/noticias_dourados/noticias_dourados_2026.json';

const App = () => {
    const [noticias, setNoticias] = useState([]);
    const [busca, setBusca] = useState('');
    const [noticiaSelecionada, setNoticiaSelecionada] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        const buscarNoticias = async () => {
            try {
                const resposta = await fetch(URL_NOTICIAS);

                if (!resposta.ok) {
                    throw new Error('Não foi possível carregar as notícias.');
                }

                const dados = await resposta.json();
                setNoticias(dados);
            } catch (erro) {
                setErro(erro.message);
            } finally {
                setCarregando(false);
            }
        };

        buscarNoticias();
    }, []);

    const noticiasFiltradas = noticias.filter((noticia) => {
        const termo = busca.toLowerCase().trim();

        return (
            noticia.titulo.toLowerCase().includes(termo) ||
            noticia.resumo.toLowerCase().includes(termo) ||
            noticia.noticia.toLowerCase().includes(termo) ||
            noticia.autor.toLowerCase().includes(termo)
        );
    });

    return (
        <>
            <Cabecalho />

            <main className="container">
                {noticiaSelecionada ? (
                    <NoticiaCompleta
                        noticia={noticiaSelecionada}
                        aoVoltar={() => setNoticiaSelecionada(null)}
                    />
                ) : (
                    <>
                        <BuscaNoticias
                            busca={busca}
                            setBusca={setBusca}
                        />

                        {carregando && <p>Carregando notícias...</p>}

                        {erro && <p className="mensagem-erro">{erro}</p>}

                        {!carregando && !erro && noticiasFiltradas.length === 0 && (
                            <p>Nenhuma notícia encontrada.</p>
                        )}

                        <section className="lista-noticias">
                            {noticiasFiltradas.map((noticia) => (
                                <CardNoticia
                                    key={noticia.id_noticia}
                                    noticia={noticia}
                                    aoAbrir={() => setNoticiaSelecionada(noticia)}
                                />
                            ))}
                        </section>
                    </>
                )}
            </main>

            <Rodape />
        </>
    );
};

export default App;
