
import type { Book } from "../tipos/Book"

type Props = {
    book: Book
    onDelete: (_id: string) => void;
    onUpdateStatus: (_id: string, status: "Lido" | "Não lido") => void;
    pending?: boolean;
}


const BookItem = ({ book, onDelete, onUpdateStatus, pending}: Props) => {

     const inverterStatus = () => {
        const novoStatus = book.status === "Lido" ? "Não lido" : "Lido";
        if (book._id) onUpdateStatus(book._id, novoStatus);
    }

    return (
        <div className="book-item">
            <div>
                <strong>{book.title}</strong>
            </div>
            <p>{book.author}</p>
            <div className="book-actions">
                <button
                disabled={pending}
                onClick={() => { if (book._id) onDelete(book._id); }}
                >
                    {pending ? '...' : 'Delete'}
                </button>
                <button disabled={pending} onClick={inverterStatus}>
                    {pending ? '...' : 'Inverter Status'}
                </button>
            </div>
        </div>
    )
}

export default BookItem