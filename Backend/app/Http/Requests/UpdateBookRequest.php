<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateBookRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'genre' => 'nullable|string|max:100',
            'publication_year' => 'nullable|integer|min:1000|max:' . date('Y'),
            'status' => 'required|in:Pendiente,Leyendo,Terminado',
            'rating' => 'nullable|integer|min:1|max:5',
            'notes' => 'nullable|string'
        ];
    }

    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            if (
                $this->rating &&
                $this->status !== 'Terminado'
            ) {
                $validator->errors()->add(
                    'rating',
                    'Solo se puede calificar un libro terminado.'
                );
            }
        });
    }
}

