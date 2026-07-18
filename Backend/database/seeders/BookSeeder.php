<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Book;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        $books = [
            [
                'title' => 'Clean Code',
                'author' => 'Robert C. Martin',
                'genre' => 'Programming',
                'publication_year' => 2008,
                'status' => 'Terminado',
                'rating' => 5,
            ],
            [
                'title' => 'The Pragmatic Programmer',
                'author' => 'Andrew Hunt',
                'genre' => 'Programming',
                'publication_year' => 1999,
                'status' => 'Leyendo',
                'rating' => null,
            ],
            [
                'title' => 'Atomic Habits',
                'author' => 'James Clear',
                'genre' => 'Self Help',
                'publication_year' => 2018,
                'status' => 'Pendiente',
                'rating' => null,
            ],
            [
                'title' => '1984',
                'author' => 'George Orwell',
                'genre' => 'Novel',
                'publication_year' => 1949,
                'status' => 'Terminado',
                'rating' => 5,
            ],
            [
                'title' => 'The Hobbit',
                'author' => 'J.R.R. Tolkien',
                'genre' => 'Fantasy',
                'publication_year' => 1937,
                'status' => 'Leyendo',
                'rating' => null,
            ],
        ];

        foreach ($books as $book) {
            Book::create($book);
        }
    }
}