<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EvaluationController extends Controller
{
    public function index()
    {
        // Memanggil data siswa beserta relasi nilai kriterianya (jika ada)
        $students = Student::with('evaluation')->latest()->get();

        return Inertia::render('Evaluation/Index', [
            'students' => $students
        ]);
    }

    public function update(Request $request, Student $student)
    {
        $validated = $request->validate([
            'nilai_raport' => 'required|numeric|min:0|max:100',
            'kehadiran'    => 'required|numeric|min:0|max:100',
            'prestasi'     => 'required|integer|min:1|max:5',
            'organisasi'   => 'required|integer|min:1|max:3',
        ]);

        // Menyimpan nilai baru atau memperbarui nilai yang sudah ada
        $student->evaluation()->updateOrCreate(
            ['student_id' => $student->id],
            $validated
        );

        return redirect()->back();
    }
}
