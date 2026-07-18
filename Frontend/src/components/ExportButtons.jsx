import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExportButtons({ books }) {

    const exportExcel = () => {

        const data = books.map(book => ({
            Título: book.title,
            Autor: book.author,
            Género: book.genre,
            Año: book.publication_year,
            Estado: book.status,
            Rating: book.rating ?? "-"
        }));

        const worksheet = XLSX.utils.json_to_sheet(data);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Libros");

        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array",
        });

        const file = new Blob(
            [excelBuffer],
            {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            }
        );

        saveAs(file, "BookTracker.xlsx");
    };

    return (
        <button
            className="btn btn-success"
            onClick={exportExcel}
        >
            📊 Exportar Excel
        </button>
    );
}

export default ExportButtons;