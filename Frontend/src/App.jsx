import { useEffect, useState } from "react";
import api from "./services/api";
import StatsCards from "./components/StatsCards";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";

function App() {
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [stats, setStats] = useState({
    total_books: 0,
    pending_books: 0,
    reading_books: 0,
    finished_books: 0,
    average_rating: 0,
  });

  useEffect(() => {
    loadBooks();
  }, [search, statusFilter]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadBooks = async () => {
    try {
      const response = await api.get("/books", {
        params: {
          search,
          status: statusFilter,
        },
      });

      setBooks(response.data.data);
    } catch (error) {
      console.error("Error cargando libros:", error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await api.get("/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error cargando estadísticas:", error);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de eliminar este libro?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/books/${id}`);

      loadBooks();
      loadStats();
    } catch (error) {
      console.error(error);
      alert("No se pudo eliminar el libro.");
    }
  };

  const handleSave = async (bookData) => {
    try {
      if (editingBook) {
        await api.put(`/books/${editingBook.id}`, bookData);
      } else {
        await api.post("/books", bookData);
      }

      setShowModal(false);
      setEditingBook(null);

      loadBooks();
      loadStats();
    } catch (error) {
      console.error(error);
      alert("Error al guardar el libro");
    }
  };

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1 className="text-center mb-4">📚 Book Tracker</h1>

      <StatsCards stats={stats} />

      <hr />

      <div className="row mb-4">

        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Buscar por título o autor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Leyendo">Leyendo</option>
            <option value="Terminado">Terminado</option>
          </select>
        </div>

      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h2>Listado de Libros</h2>

        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingBook(null);
            setShowModal(true);
          }}
        >
          + Agregar Libro
        </button>

      </div>

      <BookList
        books={books}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <BookForm
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingBook(null);
        }}
        onSave={handleSave}
        editingBook={editingBook}
      />
    </div>
  );
}

export default App;