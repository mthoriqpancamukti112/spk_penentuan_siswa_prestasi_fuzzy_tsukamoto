<?php

namespace App\Http\Controllers;

use Barryvdh\DomPDF\Facade\Pdf;
use App\Models\Student;
use App\Services\FuzzyTsukamotoService;
// use Illuminate\Http\Request;
use Inertia\Inertia;

class SpkResultController extends Controller
{
    protected $fuzzyService;

    // Inject Service Fuzzy Tsukamoto ke dalam Controller
    public function __construct(FuzzyTsukamotoService $fuzzyService)
    {
        $this->fuzzyService = $fuzzyService;
    }

    public function index()
    {
        // Ambil data siswa yang sudah memiliki nilai kriteria, beserta hasil SPK-nya
        $students = Student::has('evaluation')
            ->with(['evaluation', 'spkResult'])
            ->get();

        // Urutkan berdasarkan nilai akhir (Z) dari yang tertinggi secara dinamis untuk ranking
        $rankings = $students->sortByDesc(function ($student) {
            return $student->spkResult ? $student->spkResult->nilai_akhir : 0;
        })->values();

        return Inertia::render('Ranking/Index', [
            'rankings' => $rankings
        ]);
    }

    public function calculateAll()
    {
        // Ambil semua siswa yang sudah diinput nilai kriterianya
        $students = Student::has('evaluation')->with('evaluation')->get();

        foreach ($students as $student) {
            // Jalankan core engine matematika Fuzzy Tsukamoto
            $result = $this->fuzzyService->calculate($student->evaluation);

            // Simpan atau perbarui hasil ke tabel spk_results
            $student->spkResult()->updateOrCreate(
                ['student_id' => $student->id],
                [
                    'nilai_akhir' => $result['nilai_akhir'],
                    'kesimpulan'  => $result['kesimpulan']
                ]
            );
        }

        return redirect()->back();
    }

    public function printPDF()
    {
        // Ambil data yang sudah dirangking
        $students = Student::has('spkResult')->with('spkResult')->get();
        $rankings = $students->sortByDesc(function ($student) {
            return $student->spkResult->nilai_akhir;
        })->values();

        // Load tampilan Blade ke PDF
        $pdf = Pdf::loadView('exports.ranking-pdf', ['rankings' => $rankings]);

        // Setting kertas A4
        $pdf->setPaper('A4', 'portrait');

        // Download otomatis
        return $pdf->download('Laporan_Hasil_SPK_SMAN7.pdf');
    }
}
