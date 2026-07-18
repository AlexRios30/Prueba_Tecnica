function BookList({ books, onEdit, onDelete }) {
  const getStatusBadge = (status) => {
    switch (status) {
      case "Pendiente":
        return <span className="badge bg-secondary">{status}</span>;

      case "Leyendo":
        return <span className="badge bg-warning text-dark">{status}</span>;

      case "Terminado":
        return <span className="badge bg-success">{status}</span>;

      default:
        return <span className="badge bg-light text-dark">{status}</span>;
    }
  };

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">

        <thead className="table-dark">
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Género</th>
            <th>Año</th>
            <th>Estado</th>
            <th>⭐ Rating</th>
            <th width="180">Acciones</th>
          </tr>
        </thead>

        <tbody>

          {books.length === 0 ? (

            <tr>
              <td colSpan="7" className="text-center py-5">
                No se encontraron libros.
              </td>
            </tr>

          ) : (

            books.map((book) => (

              <tr key={book.id}>

                <td className="fw-semibold">{book.title}</td>

                <td>{book.author}</td>

                <td>{book.genre}</td>

                <td>{book.publication_year}</td>

                <td>{getStatusBadge(book.status)}</td>

                <td>
                  {book.rating ? (
                    <>
                      ⭐ {book.rating}/5
                    </>
                  ) : (
                    "-"
                  )}
                </td>

                <td>

                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => onEdit(book)}
                  >
                    ✏️ Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(book.id)}
                  >
                    🗑 Eliminar
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>
    </div>
  );
}

export default BookList;