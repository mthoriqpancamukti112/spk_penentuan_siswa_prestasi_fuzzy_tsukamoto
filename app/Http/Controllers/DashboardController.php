<?php

namespace App\Http\Controllers;

use App\Models\SpkResult;
use App\Models\Student;
// use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Ambil agregasi data untuk kartu statistik
        $totalSiswa = Student::count();
        $sudahDihitung = SpkResult::count();

        $sangatBerprestasi = SpkResult::where('kesimpulan', 'Sangat Berprestasi')->count();
        $berprestasi = SpkResult::where('kesimpulan', 'Berprestasi')->count();
        $tidakBerprestasi = SpkResult::where('kesimpulan', 'Tidak Berprestasi')->count();

        // 2. Format data khusus untuk grafik Recharts
        $chartData = [
            ['name' => 'Sangat Berprestasi', 'value' => $sangatBerprestasi, 'color' => '#10b981'], // emerald-500
            ['name' => 'Berprestasi', 'value' => $berprestasi, 'color' => '#3b82f6'], // blue-500
            ['name' => 'Tidak Berprestasi', 'value' => $tidakBerprestasi, 'color' => '#ef4444'], // red-500
        ];

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalSiswa' => $totalSiswa,
                'sudahDihitung' => $sudahDihitung,
                'kandidat' => $sangatBerprestasi + $berprestasi, // Total yang masuk kategori berprestasi
            ],
            'chartData' => $chartData
        ]);
    }
}
