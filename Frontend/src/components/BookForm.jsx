import { useState, useEffect } from "react";

function BookForm({ show, onClose, onSave, editingBook }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    publication_year: "",
    status: "Pendiente",
    rating: "",
  });

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title,
        author: editingBook.author,
        genre: editingBook.genre,
        publication_year: editingBook.publication_year,
        status: editingBook.status,
        rating: editingBook.rating ?? "",
      });
    } else {
      setForm({
        title: "",
        author: "",
        genre: "",
        publication_year: "",
        status: "Pendiente",
        rating: "",
      });
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  if (!show) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              {editingBook ? "Editar Libro" : "Nuevo Libro"}
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="modal-body">

              <div className="mb-3">
                <label>Título</label>
                <input
                  className="form-control"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Autor</label>
                <input
                  className="form-control"
                  name="author"
                  value={form.author}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Género</label>
                <input
                  className="form-control"
                  name="genre"
                  value={form.genre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Año</label>
                <input
                  type="number"
                  className="form-control"
                  name="publication_year"
                  value={form.publication_year}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Estado</label>
                <select
                  className="form-select"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Pendiente</option>
                  <option>Leyendo</option>
                  <option>Terminado</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Calificación</label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  className="form-control"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Guardar
              </button>

            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default BookForm;