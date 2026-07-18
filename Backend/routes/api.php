<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BookController;    

Route::get('/books/export', [BookController::class, 'export']);
Route::apiResource('books', BookController::class);
Route::get('/stats', [BookController::class, 'stats']);