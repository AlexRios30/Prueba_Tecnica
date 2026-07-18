function BookList({ books, onEdit, onDelete }) {
    return (
        <table className="table table-striped table-hover">
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Género</th>
                    <th>Año</th>
                    <th>Estado</th>
                    <th>⭐</th>
                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody>

                {books.map(book => (

                    <tr key={book.id}>

                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.genre}</td>
                        <td>{book.publication_year}</td>
                        <td>{book.status}</td>
                        <td>{book.rating ?? "-"}</td>
                        <td>

                            <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => onEdit(book)}
                            >
                                Editar
                            </button>

                            {" "}

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => onDelete(book.id)}
                            >
                                Eliminar
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>
    );
}

export default BookList;