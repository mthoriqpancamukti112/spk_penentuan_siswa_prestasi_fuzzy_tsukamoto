<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Laporan Hasil SPK</title>
    <style>
        body { font-family: sans-serif; font-size: 10pt; color: #333; line-height: 1.5; }
        .kop-surat { width: 100%; border-bottom: 3px solid #1a365d; padding-bottom: 10px; margin-bottom: 20px; text-align: center; }
        .kop-surat h2 { font-size: 16pt; margin: 0; color: #1a365d; }
        .kop-surat p { font-size: 10pt; margin: 2px 0; color: #555; }
        .judul { text-align: center; margin-bottom: 20px; }
        .judul h3 { margin: 0; }
        .table-data { width: 100%; border-collapse: collapse; margin-top: 10px; }
        .table-data th, .table-data td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        .table-data th { background-color: #1a365d; color: white; text-align: center; }
        .center { text-align: center; }
        .ttd { width: 100%; margin-top: 50px; }
        .ttd td { border: none; padding: 0; text-align: right; }
    </style>
</head>
<body>
    <div class="kop-surat">
        <p style="text-transform: uppercase; font-weight: bold;">Pemerintah Provinsi Nusa Tenggara Barat</p>
        <h2>SMA NEGERI 7 MATARAM</h2>
        <p>Jl. Panglima Besar Sudirman No. 7, Mataram, NTB | Telp: (0370) 123456</p>
    </div>

    <div class="judul">
        <h3>LAPORAN HASIL PENENTUAN SISWA BERPRESTASI</h3>
        <p>Metode Fuzzy Tsukamoto (Periode 2025/2026)</p>
    </div>

    <table class="table-data">
        <thead>
            <tr>
                <th style="width: 8%">Peringkat</th>
                <th>NISN</th>
                <th>Nama Siswa</th>
                <th>Kelas - Jurusan</th>
                <th>Nilai Akhir (Z)</th>
                <th>Kesimpulan</th>
            </tr>
        </thead>
        <tbody>
            @foreach($rankings as $index => $student)
            <tr>
                <td class="center">{{ $index + 1 }}</td>
                <td>{{ $student->nisn }}</td>
                <td><b>{{ $student->nama }}</b></td>
                <td>{{ $student->kelas }} - {{ $student->jurusan }}</td>
                <td class="center"><b>{{ number_format($student->spkResult->nilai_akhir, 2) }}</b></td>
                <td class="center">{{ $student->spkResult->kesimpulan }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <table class="ttd">
        <tr>
            <td style="width: 60%"></td>
            <td style="width: 40%; text-align: center;">
                <p>Mataram, {{ date('d F Y') }}<br>Kepala Sekolah SMAN 7 Mataram</p>
                <br><br><br>
                <p><b><u>Nama Kepala Sekolah</u></b><br>NIP. 19750824 200312 1 002</p>
            </td>
        </tr>
    </table>
</body>
</html>
