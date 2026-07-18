<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookRequest;
use App\Http\Requests\UpdateBookRequest;
use App\Models\Book;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Book::query();

        // Buscar por título o autor
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                ->orWhere('author', 'like', "%{$search}%");
            });
        }

        // Filtro por estado
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filtro por género
        if ($request->filled('genre')) {
            $query->where('genre', $request->genre);
        }

        // Ordenamiento
        $sort = $request->get('sort', 'created_at');
        $direction = $request->get('direction', 'desc');

        $allowedSorts = [
            'title',
            'publication_year',
            'rating',
            'created_at'
        ];

        if (! in_array($sort, $allowedSorts)) {
            $sort = 'created_at';
        }

        $books = $query
            ->orderBy($sort, $direction)
            ->paginate(10);

        return response()->json($books);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBookRequest $request): JsonResponse
    {
        $book = Book::create($request->validated());

        return response()->json([
            'message' => 'Libro creado correctamente.',
            'data' => $book
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        $book = Book::findOrFail($id);

        return response()->json($book);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBookRequest $request, string $id): JsonResponse
    {
        $book = Book::findOrFail($id);

        $book->update($request->validated());

        return response()->json([
            'message' => 'Libro actualizado correctamente.',
            'data' => $book
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        $book = Book::findOrFail($id);

        $book->delete();

        return response()->json([
            'message' => 'Libro eliminado correctamente.'
        ]);
    }

    public function stats(): JsonResponse
    {
        return response()->json([
            'total_books' => Book::count(),
            'pending_books' => Book::where('status', 'Pendiente')->count(),
            'reading_books' => Book::where('status', 'Leyendo')->count(),
            'finished_books' => Book::where('status', 'Terminado')->count(),
            'average_rating' => round(Book::whereNotNull('rating')->avg('rating'), 2),
        ]);
    }

    public function export(): StreamedResponse
    {
        $fileName = 'books.csv';

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename={$fileName}",
        ];

        $callback = function () {

        $file = fopen('php://output', 'w');

        echo "\xEF\xBB\xBF";

        fputcsv($file, [
            'Título',
            'Autor',
            'Género',
            'Año',
            'Estado',
            'Calificación',
            'Notas'
        ], ';');

            Book::orderBy('title')->chunk(200, function ($books) use ($file) {

                foreach ($books as $book) {

                    fputcsv($file, [
                        $book->title,
                        $book->author,
                        $book->genre,
                        $book->publication_year,
                        $book->status,
                        $book->rating,
                        $book->notes,
                    ], ';');
                }
            });

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
