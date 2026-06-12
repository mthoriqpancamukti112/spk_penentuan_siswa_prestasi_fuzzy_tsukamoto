import DashboardLayout from "@/Layouts/DashboardLayout/Index";
import { Head, router } from "@inertiajs/react";
import {
    IconCpu,
    IconTrophy,
    IconMedal,
    IconPrinter,
} from "@tabler/icons-react";
import { useState } from "react";

interface RankingProps {
    rankings: any[];
    auth: any;
}

export default function Index({ rankings, auth }: RankingProps) {
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCalculate = () => {
        setIsProcessing(true);
        router.post(
            route("rankings.calculate"),
            {},
            {
                onFinish: () => setIsProcessing(false),
            },
        );
    };

    // Helper untuk memberikan warna/ikon khusus pada top 3 besar
    const renderRankBadge = (index: number, student: any) => {
        // Jika belum ada hasil perhitungan, tampilkan strip (-)
        if (!student.spk_result)
            return <span className="font-medium text-gray-400">-</span>;

        // Jika sudah dihitung, baru berikan medali sesuai urutan
        if (index === 0)
            return (
                <span className="inline-flex items-center gap-1 px-2 py-1 font-bold border rounded-lg text-amber-500 bg-amber-50 border-amber-200">
                    <IconMedal size={16} /> 1
                </span>
            );
        if (index === 1)
            return (
                <span className="inline-flex items-center gap-1 px-2 py-1 font-bold border rounded-lg text-slate-400 bg-slate-50 border-slate-200">
                    <IconMedal size={16} /> 2
                </span>
            );
        if (index === 2)
            return (
                <span className="inline-flex items-center gap-1 px-2 py-1 font-bold border rounded-lg text-amber-700 bg-amber-50/50 border-amber-200/50">
                    <IconMedal size={16} /> 3
                </span>
            );

        return (
            <span className="pl-2 font-medium text-gray-500">{index + 1}</span>
        );
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Hasil Kelayakan & Ranking" />

            <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Hasil Perhitungan & Ranking
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Urutan rekomendasi siswa berprestasi SMAN 7 Mataram
                        berdasarkan metode Fuzzy Tsukamoto.
                    </p>
                </div>

                <div className="flex gap-3">
                    {/* Tombol Cetak PDF */}
                    <a
                        href={route("rankings.pdf")}
                        target="_blank"
                        className="flex items-center gap-2 bg-white text-gray-700 px-5 py-2.5 rounded-xl border border-gray-200 font-bold hover:bg-gray-50 transition text-sm"
                    >
                        <IconPrinter size={18} className="text-gray-500" />
                        Cetak Laporan PDF
                    </a>

                    {/* Tombol Hitung yang sudah ada */}
                    <button
                        onClick={handleCalculate}
                        disabled={isProcessing || rankings.length === 0}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2.5 rounded-xl font-bold hover:opacity-90 transition shadow-lg shadow-blue-100 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <IconCpu
                            size={18}
                            className={isProcessing ? "animate-spin" : ""}
                        />
                        {isProcessing
                            ? "Memproses Rumus..."
                            : "Mulai Perhitungan"}
                    </button>
                </div>
            </div>

            {/* Tabel Ranking */}
            <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-100 bg-gray-50/75">
                                <th className="w-24 px-6 py-4">Peringkat</th>
                                <th className="px-6 py-4">Nama Siswa</th>
                                <th className="px-6 py-4">NISN</th>
                                <th className="px-6 py-4">Jurusan</th>
                                <th className="px-6 py-4 text-center">
                                    Nilai Akhir (Z)
                                </th>
                                <th className="px-6 py-4 text-center">
                                    Kesimpulan Sistem
                                </th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
                            {rankings.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="py-8 font-medium text-center text-gray-400"
                                    >
                                        Belum ada data kriteria yang siap
                                        diproses. Pastikan data kriteria siswa
                                        sudah diisi.
                                    </td>
                                </tr>
                            ) : (
                                rankings.map((student, index) => (
                                    <tr
                                        key={student.id}
                                        className="transition-colors hover:bg-gray-50/50"
                                    >
                                        <td className="px-6 py-4 font-medium">
                                            {renderRankBadge(index, student)}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-gray-900">
                                            {student.nama}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-gray-500">
                                            {student.nisn}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {student.kelas} - {student.jurusan}
                                        </td>

                                        {/* Kolom Nilai Akhir Crisp Z */}
                                        <td className="px-6 py-4 font-mono text-base font-bold text-center text-blue-600 bg-blue-50/10">
                                            {student.spk_result ? (
                                                parseFloat(
                                                    student.spk_result
                                                        .nilai_akhir,
                                                ).toFixed(2)
                                            ) : (
                                                <span className="font-sans text-xs italic font-normal text-gray-400">
                                                    Belum Dihitung
                                                </span>
                                            )}
                                        </td>

                                        {/* Status Hasil Rekomendasi */}
                                        <td className="px-6 py-4 text-center">
                                            {student.spk_result ? (
                                                <span
                                                    className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                                                        student.spk_result
                                                            .kesimpulan ===
                                                        "Sangat Berprestasi"
                                                            ? "bg-green-50 text-green-700 border-green-200"
                                                            : student.spk_result
                                                                    .kesimpulan ===
                                                                "Berprestasi"
                                                              ? "bg-blue-50 text-blue-700 border-blue-200"
                                                              : "bg-red-50 text-red-700 border-red-200"
                                                    }`}
                                                >
                                                    {
                                                        student.spk_result
                                                            .kesimpulan
                                                    }
                                                </span>
                                            ) : (
                                                <span className="text-gray-400">
                                                    -
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
