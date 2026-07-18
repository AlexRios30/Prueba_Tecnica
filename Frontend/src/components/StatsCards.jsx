function StatsCards({ stats }) {
  return (
    <div
      className="row g-3 mb-4"
    >
      <Card title="📚 Total" value={stats.total_books} />
      <Card title="⏳ Pendientes" value={stats.pending_books} />
      <Card title="📖 Leyendo" value={stats.reading_books} />
      <Card title="✅ Terminados" value={stats.finished_books} />
      <Card title="⭐ Promedio" value={stats.average_rating ?? 0} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="col">
      <div
        className="card shadow-sm h-100"
        style={{
          minHeight: "150px",
        }}
      >
        <div
          className="card-body d-flex flex-column justify-content-center align-items-center"
        >
          <h5
            className="text-center mb-3"
            style={{
              minHeight: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {title}
          </h5>

          <h2 className="fw-bold mb-0">
            {value}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;