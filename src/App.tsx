
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import BookForm from './components/BookForm'
import type { Book } from './tipos/Book'
import BookList from './components/BookList'
import axios from 'axios'


const API = 'https://crudcrud.com/api/7e087ae487f148f28109636cda9ac6c6/livros'

   
function App() {

  const [books, setBooks] = useState<Book[]>([])
  const [filtro, setFiltro] = useState<'todos' | 'lidos' | 'nao_lidos'>('todos')
  const [modalAberto, setModalAberto] = useState<boolean>(false)
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set())
  const [errorMsg, setErrorMsg] = useState<string>("")

  const adicionarLivro = (dados: Book) => {
    axios
      .post<Book>(API, dados)
      .then(res => setBooks(prev => [...prev, res.data]))
  }

    // Atualiza status no backend e local
    const atualizarStatus = (_id: string, status: "Lido" | "Não lido") => {
      const livro = books.find(b => b._id === _id);
      if (!livro) return;
      const previous = books;
      setErrorMsg("");
      // marca pendente
      setPendingIds(prev => new Set(prev).add(_id));
      // atualização otimista
      setBooks(prev => prev.map(b => b._id === _id ? { ...b, status } : b));
      axios
        .put(`${API}/${_id}`, { ...livro, status })
        .catch(() => {
          setBooks(previous); // rollback
          setErrorMsg('Falha ao atualizar status. Tente novamente.');
        })
        .finally(() => {
          setPendingIds(prev => {
            const next = new Set(prev);
            next.delete(_id);
            return next;
          });
        });
    }

  useEffect(() => {
    axios.get<Book[]>(API)
    .then(response => setBooks(response.data))
  },[])



  const handleDelete = (_id: string) => {
    const previous = books;
    setErrorMsg("");
    setPendingIds(prev => new Set(prev).add(_id));
    // otimista: remove da UI
    setBooks(prevBooks => prevBooks.filter(book => book._id !== _id));
    axios
      .delete(`${API}/${_id}`)
      .catch(() => {
        setBooks(previous); // rollback
        setErrorMsg('Falha ao deletar o livro. Tente novamente.');
      })
      .finally(() => {
        setPendingIds(prev => {
          const next = new Set(prev);
          next.delete(_id);
          return next;
        });
      });
  }

  const livrosVisiveis = useMemo(() => {
    if (filtro === 'lidos') return books.filter(b => b.status === 'Lido')
    if (filtro === 'nao_lidos') return books.filter(b => b.status === 'Não lido')
    return books
  }, [books, filtro])

  const contadores = useMemo(() => {
    const lidos = books.filter(b => b.status === 'Lido').length
    const naoLidos = books.filter(b => b.status === 'Não lido').length
    const total = books.length
    return { total, lidos, naoLidos }
  }, [books])

  return (
    <div>
      {!modalAberto && (
        <button className="open-modal-btn" onClick={() => setModalAberto(true)}>
          Abrir Biblioteca
        </button>
      )}

      {modalAberto && (
        <div className="modal-overlay" onClick={() => setModalAberto(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Minha Biblioteca</h2>
              <button className="close-btn" onClick={() => setModalAberto(false)}>✕</button>
            </div>
            <div className="modal-body">
              {errorMsg && (
                <div className="alert">
                  {errorMsg}
                </div>
              )}
              <div className="filters">
                <button
                  className={`filter-btn ${filtro === 'todos' ? 'active' : ''}`}
                  onClick={() => setFiltro('todos')}
                >
                  Todos <span className="badge">{contadores.total}</span>
                </button>
                <button
                  className={`filter-btn ${filtro === 'lidos' ? 'active' : ''}`}
                  onClick={() => setFiltro('lidos')}
                >
                  Lidos <span className="badge">{contadores.lidos}</span>
                </button>
                <button
                  className={`filter-btn ${filtro === 'nao_lidos' ? 'active' : ''}`}
                  onClick={() => setFiltro('nao_lidos')}
                >
                  Não lidos <span className="badge">{contadores.naoLidos}</span>
                </button>
              </div>
              <BookForm aoEnviar={adicionarLivro} />
              <BookList
               list={livrosVisiveis}
                onDelete={handleDelete} 
                onUpdateStatus={atualizarStatus}
                pendingIds={pendingIds}
               />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App