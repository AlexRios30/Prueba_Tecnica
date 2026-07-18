import { useEffect, useState } from "react";
import api from "./services/api";
import StatsCards from "./components/StatsCards";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import Swal from "sweetalert2";
import ExportButtons from "./components/ExportButtons";

function App() {
  const [books, setBooks] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [sort, setSort] = useState("created_at");
  const [direction, setDirection] = useState("desc");

  // NUEVO
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const [stats, setStats] = useState({
    total_books: 0,
    pending_books: 0,
    reading_books: 0,
    finished_books: 0,
    average_rating: 0,
  });

  useEffect(() => {
    loadBooks();
  }, [search, statusFilter, sort, direction, currentPage]);

  useEffect(() => {
    loadStats();
  }, []);

  // Cuando cambie un filtro volver a la primera página
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, sort, direction]);

  const loadBooks = async () => {
    try {
      const response = await api.get("/books", {
        params: {
          page: currentPage,
          search,
          status: statusFilter,
          sort,
          direction,
        },
      });

      setBooks(response.data.data);

      setCurrentPage(response.data.current_page);
      setLastPage(response.data.last_page);
    } catch (error) {
      console.error(error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await api.get("/stats");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowModal(true);
  };

const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "¿Eliminar libro?",
    text: "Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#dc3545",
  });

  if (!result.isConfirmed) return;

  try {
    await api.delete(`/books/${id}`);

    await Swal.fire({
      icon: "success",
      title: "Libro eliminado",
      text: "El libro fue eliminado correctamente.",
      timer: 1800,
      showConfirmButton: false,
    });

    loadBooks();
    loadStats();

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "No se pudo eliminar el libro.",
    });
  }
};

const handleSave = async (bookData) => {
  try {

    if (editingBook) {
      await api.put(`/books/${editingBook.id}`, bookData);

      Swal.fire({
        icon: "success",
        title: "Libro actualizado",
        timer: 1700,
        showConfirmButton: false,
      });

    } else {

      await api.post("/books", bookData);

      Swal.fire({
        icon: "success",
        title: "Libro agregado",
        timer: 1700,
        showConfirmButton: false,
      });

    }

    setShowModal(false);
    setEditingBook(null);

    loadBooks();
    loadStats();

  } catch (error) {

    Swal.fire({
      icon: "error",
      title: "Error",
      text: "No fue posible guardar el libro, ya que el estado no es válido.",
    });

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

      <div className="row g-3 align-items-end mb-4">
        <div className="col-md-4">
          <label className="form-label">Buscar</label>

          <input
            type="text"
            className="form-control"
            placeholder="Título o autor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Estado</label>

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Leyendo">Leyendo</option>
            <option value="Terminado">Terminado</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Ordenar por</label>

          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="created_at">Fecha</option>
            <option value="title">Título</option>
            <option value="publication_year">Año</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div className="col-md-2">
          <label className="form-label">Dirección</label>

          <select
            className="form-select"
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
          >
            <option value="asc">Ascendente</option>
            <option value="desc">Descendente</option>
          </select>
        </div>

        <div className="d-grid gap-2">

          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingBook(null);
              setShowModal(true);
            }}
        >
              + Agregar Libro
          </button>

    <ExportButtons books={books} />

  </div>
      </div>

      <h2 className="mb-3">Listado de Libros</h2>

      <BookList
        books={books}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* PAGINACIÓN */}

      <div className="d-flex justify-content-center gap-2 mt-4">
        <button
          className="btn btn-outline-primary"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ← Anterior
        </button>

        <button className="btn btn-secondary" disabled>
          Página {currentPage} de {lastPage}
        </button>

        <button
          className="btn btn-outline-primary"
          disabled={currentPage === lastPage}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Siguiente →
        </button>
      </div>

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