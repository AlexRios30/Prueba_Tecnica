import api from "../services/api";

function ExportButtons() {

    const exportCSV = async () => {

        const response = await api.get("/books/export", {
            responseType: "blob",
        });

        const url = window.URL.createObjectURL(
            new Blob([response.data])
        );

        const link = document.createElement("a");

        link.href = url;
        link.download = "books.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();
    };

    return (
        <button
            className="btn btn-success"
            onClick={exportCSV}
        >
            📄 Exportar CSV
        </button>
    );
}

export default ExportButtons;