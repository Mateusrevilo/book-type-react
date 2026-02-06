import BookItem from "./BookItem"
import type { Book } from "../tipos/Book"; // Adjust the path if your Book type is elsewhere

type Props = {
    list: Book[]
    onDelete: (_id: string) => void;
    onUpdateStatus: (_id: string, status: "Lido" | "Não lido") => void;
    pendingIds?: Set<string>;
      
}

const BookList = ({ list, onDelete, onUpdateStatus, pendingIds }: Props) => {

    if (list.length === 0)
        return <p>Nenhum Livro Adicionado</p>

    return (
        <div>
            {list.map(item => (<BookItem key={item._id}
                book={item}
                onDelete={onDelete}
                onUpdateStatus={onUpdateStatus}
                pending={!!(item._id && pendingIds?.has(item._id))}
            />))}
        </div>
    )
}

export default BookList