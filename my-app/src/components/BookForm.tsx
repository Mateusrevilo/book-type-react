import { useState } from "react"
import type { FormEvent } from "react";
import type { Book } from "../tipos/Book";

type Props = {
    aoEnviar: (books: Book) => void;

}


const BookForm = ({ aoEnviar }: Props) => {

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

    const enviarForm = (e: FormEvent) => {
        e.preventDefault();
        if (!title || !author) return;
        aoEnviar({ title, author, status });
        setTitle('');
        setAuthor('');
    }


    return (
        <div>
            <h1>Adicionar Livro:</h1>
            <form className="form-grid" onSubmit={enviarForm}>
                <div className="form-row">
                    <label htmlFor="title">Name:</label>
                    <input id="title" className="input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className="form-row">
                    <label htmlFor="author">Author:</label>
                    <input id="author" className="input" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} />
                </div>

                <div className="form-row">
                    <label htmlFor="status">Status:</label>
                    <select id="status" className="select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as "Lido" | "Não lido")}
                    >
                        <option value="Lido">Lido</option>
                        <option value="Não lido">Não lido</option>
                    </select>
                </div>

                <div className="form-actions">
                    <button className="primary" type="submit">Adicionar</button>
                </div>
            </form>

        </div>

    )
}

export default BookForm