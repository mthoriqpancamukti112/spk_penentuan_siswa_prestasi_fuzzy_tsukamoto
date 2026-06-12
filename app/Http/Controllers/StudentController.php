<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    public function index()
    {
        return Inertia::render('Student/Index', [
            'students' => Student::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nisn' => 'required|string|size:10|unique:students,nisn',
            'nama' => 'required|string|max:255',
            'jenis_kelamin' => 'required|in:L,P',
            'kelas' => 'required|string',
            'jurusan' => 'required|string',
        ]);

        Student::create($validated);

        return redirect()->back();
    }

    public function update(Request $request, Student $student)
    {
        $validated = $request->validate([
            'nisn' => 'required|string|size:10|unique:students,nisn,' . $student->id,
            'nama' => 'required|string|max:255',
            'jenis_kelamin' => 'required|in:L,P',
            'kelas' => 'required|string',
            'jurusan' => 'required|string',
        ]);

        $student->update($validated);

        return redirect()->back();
    }

    public function destroy(Student $student)
    {
        $student->delete();
        return redirect()->back();
    }
}
