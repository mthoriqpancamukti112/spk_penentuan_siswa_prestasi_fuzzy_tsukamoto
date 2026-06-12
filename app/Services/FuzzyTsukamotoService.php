<?php

namespace App\Services;

use App\Models\Evaluation;

class FuzzyTsukamotoService
{
    // Fungsi Linear Turun
    private function turun($x, $a, $b)
    {
        if ($x <= $a) {
            return 1;
        }

        if ($x >= $b) {
            return 0;
        }

        return ($b - $x) / ($b - $a);
    }

    // Fungsi Linear Naik
    private function naik($x, $a, $b)
    {
        if ($x <= $a) {
            return 0;
        }

        if ($x >= $b) {
            return 1;
        }

        return ($x - $a) / ($b - $a);
    }

    // Fungsi menghitung Z Konsekuen (Hasil)
    // Range Keputusan: Tidak Berprestasi (50-100 Turun), Berprestasi (50-100 Naik)
    private function zTidakBerprestasi($alpha)
    {
        // z = b - (alpha * (b - a)) => 100 - (alpha * 50)
        return 100 - ($alpha * 50);
    }

    private function zBerprestasi($alpha)
    {
        // z = a + (alpha * (b - a)) => 50 + (alpha * 50)
        return 50 + ($alpha * 50);
    }

    public function calculate(Evaluation $eval)
    {
        // 1. FUZZIFIKASI
        // A. Nilai Raport (Range Batas: 75 dan 85)
        $raportRendah = $this->turun($eval->nilai_raport, 75, 85);
        $raportTinggi = $this->naik($eval->nilai_raport, 75, 85);

        // B. Kehadiran (Range Batas: 80 dan 95)
        $hadirBuruk = $this->turun($eval->kehadiran, 80, 95);
        $hadirBaik = $this->naik($eval->kehadiran, 80, 95);

        // C. Prestasi (Range Batas: 2 dan 4)
        $prestasiKurang = $this->turun($eval->prestasi, 2, 4);
        $prestasiBaik = $this->naik($eval->prestasi, 2, 4);

        // D. Organisasi (Range Batas: 1.5 dan 2.5)
        $orgKurang = $this->turun($eval->organisasi, 1.5, 2.5);
        $orgAktif = $this->naik($eval->organisasi, 1.5, 2.5);

        // 2. INFERENSI (Rule Base)
        $rules = [];

        // KELOMPOK 1: RAPORT TINGGI & HADIR BAIK
        // R1: TINGGI, BAIK, BAIK, AKTIF -> Berprestasi
        $a1 = min($raportTinggi, $hadirBaik, $prestasiBaik, $orgAktif);
        $rules[] = ['alpha' => $a1, 'z' => $this->zBerprestasi($a1)];

        // R2: TINGGI, BAIK, BAIK, KURANG -> Berprestasi
        $a2 = min($raportTinggi, $hadirBaik, $prestasiBaik, $orgKurang);
        $rules[] = ['alpha' => $a2, 'z' => $this->zBerprestasi($a2)];

        // R3: TINGGI, BAIK, KURANG, AKTIF -> Berprestasi
        $a3 = min($raportTinggi, $hadirBaik, $prestasiKurang, $orgAktif);
        $rules[] = ['alpha' => $a3, 'z' => $this->zBerprestasi($a3)];

        // R4: TINGGI, BAIK, KURANG, KURANG -> Tidak Berprestasi (Kasus Dian Ayu)
        $a4 = min($raportTinggi, $hadirBaik, $prestasiKurang, $orgKurang);
        $rules[] = ['alpha' => $a4, 'z' => $this->zTidakBerprestasi($a4)];

        // KELOMPOK 2: RAPORT TINGGI & HADIR BURUK
        // R5: TINGGI, BURUK, BAIK, AKTIF -> Berprestasi
        $a5 = min($raportTinggi, $hadirBuruk, $prestasiBaik, $orgAktif);
        $rules[] = ['alpha' => $a5, 'z' => $this->zBerprestasi($a5)];

        // R6: TINGGI, BURUK, BAIK, KURANG -> Tidak Berprestasi
        $a6 = min($raportTinggi, $hadirBuruk, $prestasiBaik, $orgKurang);
        $rules[] = ['alpha' => $a6, 'z' => $this->zTidakBerprestasi($a6)];

        // R7: TINGGI, BURUK, KURANG, AKTIF -> Tidak Berprestasi
        $a7 = min($raportTinggi, $hadirBuruk, $prestasiKurang, $orgAktif);
        $rules[] = ['alpha' => $a7, 'z' => $this->zTidakBerprestasi($a7)];

        // R8: TINGGI, BURUK, KURANG, KURANG -> Tidak Berprestasi
        $a8 = min($raportTinggi, $hadirBuruk, $prestasiKurang, $orgKurang);
        $rules[] = ['alpha' => $a8, 'z' => $this->zTidakBerprestasi($a8)];

        // KELOMPOK 3: RAPORT RENDAH & HADIR BAIK
        // R9: RENDAH, BAIK, BAIK, AKTIF -> Berprestasi (Tertolong non-akademik sangat bagus)
        $a9 = min($raportRendah, $hadirBaik, $prestasiBaik, $orgAktif);
        $rules[] = ['alpha' => $a9, 'z' => $this->zBerprestasi($a9)];

        // R10: RENDAH, BAIK, BAIK, KURANG -> Tidak Berprestasi
        $a10 = min($raportRendah, $hadirBaik, $prestasiBaik, $orgKurang);
        $rules[] = ['alpha' => $a10, 'z' => $this->zTidakBerprestasi($a10)];

        // R11: RENDAH, BAIK, KURANG, AKTIF -> Tidak Berprestasi
        $a11 = min($raportRendah, $hadirBaik, $prestasiKurang, $orgAktif);
        $rules[] = ['alpha' => $a11, 'z' => $this->zTidakBerprestasi($a11)];

        // R12: RENDAH, BAIK, KURANG, KURANG -> Tidak Berprestasi
        $a12 = min($raportRendah, $hadirBaik, $prestasiKurang, $orgKurang);
        $rules[] = ['alpha' => $a12, 'z' => $this->zTidakBerprestasi($a12)];

        // KELOMPOK 4: RAPORT RENDAH & HADIR BURUK
        // R13: RENDAH, BURUK, BAIK, AKTIF -> Tidak Berprestasi
        $a13 = min($raportRendah, $hadirBuruk, $prestasiBaik, $orgAktif);
        $rules[] = ['alpha' => $a13, 'z' => $this->zTidakBerprestasi($a13)];

        // R14: RENDAH, BURUK, BAIK, KURANG -> Tidak Berprestasi
        $a14 = min($raportRendah, $hadirBuruk, $prestasiBaik, $orgKurang);
        $rules[] = ['alpha' => $a14, 'z' => $this->zTidakBerprestasi($a14)];

        // R15: RENDAH, BURUK, KURANG, AKTIF -> Tidak Berprestasi
        $a15 = min($raportRendah, $hadirBuruk, $prestasiKurang, $orgAktif);
        $rules[] = ['alpha' => $a15, 'z' => $this->zTidakBerprestasi($a15)];

        // R16: RENDAH, BURUK, KURANG, KURANG -> Tidak Berprestasi
        $a16 = min($raportRendah, $hadirBuruk, $prestasiKurang, $orgKurang);
        $rules[] = ['alpha' => $a16, 'z' => $this->zTidakBerprestasi($a16)];

        // 3. DEFUZZIFIKASI
        $sumAlphaZ = 0;
        $sumAlpha = 0;

        foreach ($rules as $rule) {
            $sumAlphaZ += ($rule['alpha'] * $rule['z']);
            $sumAlpha += $rule['alpha'];
        }

        // Mencegah Division by Zero
        $zAkhir = $sumAlpha > 0 ? ($sumAlphaZ / $sumAlpha) : 0;

        // Penentuan Kesimpulan (Crisp Result)
        $kesimpulan = $zAkhir >= 75 ? 'Sangat Berprestasi' : ($zAkhir >= 60 ? 'Berprestasi' : 'Tidak Berprestasi');

        return [
            'nilai_akhir' => round($zAkhir, 4),
            'kesimpulan'  => $kesimpulan
        ];
    }
}
