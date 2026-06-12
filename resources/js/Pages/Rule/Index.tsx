import DashboardLayout from "@/Layouts/DashboardLayout/Index";
import { Head } from "@inertiajs/react";
import { IconLogicAnd, IconMathFunction, IconGavel } from "@tabler/icons-react";

export default function Index({ auth }: { auth: any }) {
    const rules = [
        {
            id: "R1",
            if: "Raport TINGGI AND Hadir BAIK AND Prestasi BAIK AND Org AKTIF",
            then: "BERPRESTASI",
        },
        {
            id: "R2",
            if: "Raport TINGGI AND Hadir BAIK AND Prestasi BAIK AND Org KURANG",
            then: "BERPRESTASI",
        },
        {
            id: "R3",
            if: "Raport TINGGI AND Hadir BAIK AND Prestasi KURANG AND Org AKTIF",
            then: "BERPRESTASI",
        },
        {
            id: "R4",
            if: "Raport TINGGI AND Hadir BAIK AND Prestasi KURANG AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R5",
            if: "Raport TINGGI AND Hadir BURUK AND Prestasi BAIK AND Org AKTIF",
            then: "BERPRESTASI",
        },
        {
            id: "R6",
            if: "Raport TINGGI AND Hadir BURUK AND Prestasi BAIK AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R7",
            if: "Raport TINGGI AND Hadir BURUK AND Prestasi KURANG AND Org AKTIF",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R8",
            if: "Raport TINGGI AND Hadir BURUK AND Prestasi KURANG AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R9",
            if: "Raport RENDAH AND Hadir BAIK AND Prestasi BAIK AND Org AKTIF",
            then: "BERPRESTASI",
        },
        {
            id: "R10",
            if: "Raport RENDAH AND Hadir BAIK AND Prestasi BAIK AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R11",
            if: "Raport RENDAH AND Hadir BAIK AND Prestasi KURANG AND Org AKTIF",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R12",
            if: "Raport RENDAH AND Hadir BAIK AND Prestasi KURANG AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R13",
            if: "Raport RENDAH AND Hadir BURUK AND Prestasi BAIK AND Org AKTIF",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R14",
            if: "Raport RENDAH AND Hadir BURUK AND Prestasi BAIK AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R15",
            if: "Raport RENDAH AND Hadir BURUK AND Prestasi KURANG AND Org AKTIF",
            then: "TIDAK BERPRESTASI",
        },
        {
            id: "R16",
            if: "Raport RENDAH AND Hadir BURUK AND Prestasi KURANG AND Org KURANG",
            then: "TIDAK BERPRESTASI",
        },
    ];

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Rule Base Fuzzy Tsukamoto" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Konfigurasi Fuzzy Tsukamoto
                </h1>
                <p className="mt-1 text-gray-500">
                    Batasan himpunan (*Membership Function*) dan Aturan (*Rule
                    Base*) yang digunakan sistem.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-8 lg:grid-cols-2">
                {/* Panel 1: Fungsi Keanggotaan */}
                <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <div className="flex items-center gap-2 pb-4 mb-6 border-b border-gray-100">
                        <IconMathFunction className="text-blue-600" />
                        <h2 className="text-lg font-bold text-gray-900">
                            Parameter Fuzzifikasi
                        </h2>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 border border-gray-100 bg-gray-50 rounded-xl">
                            <h3 className="mb-2 text-sm font-bold text-gray-900">
                                1. Nilai Raport
                            </h3>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <div>
                                    <span className="font-semibold text-red-500">
                                        Rendah:
                                    </span>{" "}
                                    ≤ 75
                                </div>
                                <div>
                                    <span className="font-semibold text-amber-500">
                                        Transisi:
                                    </span>{" "}
                                    75 - 85
                                </div>
                                <div>
                                    <span className="font-semibold text-green-500">
                                        Tinggi:
                                    </span>{" "}
                                    ≥ 85
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border border-gray-100 bg-gray-50 rounded-xl">
                            <h3 className="mb-2 text-sm font-bold text-gray-900">
                                2. Kehadiran
                            </h3>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <div>
                                    <span className="font-semibold text-red-500">
                                        Buruk:
                                    </span>{" "}
                                    ≤ 80%
                                </div>
                                <div>
                                    <span className="font-semibold text-amber-500">
                                        Transisi:
                                    </span>{" "}
                                    80% - 95%
                                </div>
                                <div>
                                    <span className="font-semibold text-green-500">
                                        Baik:
                                    </span>{" "}
                                    ≥ 95%
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border border-gray-100 bg-gray-50 rounded-xl">
                            <h3 className="mb-2 text-sm font-bold text-gray-900">
                                3. Prestasi (Skor 1-5)
                            </h3>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <div>
                                    <span className="font-semibold text-red-500">
                                        Kurang:
                                    </span>{" "}
                                    ≤ 2
                                </div>
                                <div>
                                    <span className="font-semibold text-amber-500">
                                        Transisi:
                                    </span>{" "}
                                    2 - 4
                                </div>
                                <div>
                                    <span className="font-semibold text-green-500">
                                        Baik:
                                    </span>{" "}
                                    ≥ 4
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border border-gray-100 bg-gray-50 rounded-xl">
                            <h3 className="mb-2 text-sm font-bold text-gray-900">
                                4. Keaktifan Organisasi (Skor 1-3)
                            </h3>
                            <div className="flex gap-4 text-sm text-gray-600">
                                <div>
                                    <span className="font-semibold text-red-500">
                                        Kurang:
                                    </span>{" "}
                                    ≤ 1.5
                                </div>
                                <div>
                                    <span className="font-semibold text-amber-500">
                                        Transisi:
                                    </span>{" "}
                                    1.5 - 2.5
                                </div>
                                <div>
                                    <span className="font-semibold text-green-500">
                                        Aktif:
                                    </span>{" "}
                                    ≥ 2.5
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Panel 2: Defuzzifikasi Konsekuen */}
                <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <div className="flex items-center gap-2 pb-4 mb-6 border-b border-gray-100">
                        <IconGavel className="text-purple-600" />
                        <h2 className="text-lg font-bold text-gray-900">
                            Parameter Defuzzifikasi (Z)
                        </h2>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-gray-600">
                        Nilai batas (Z) dari konsekuen ditetapkan menggunakan
                        himpunan linear monoton (50 - 100) sebagai standar
                        perhitungan Tsukamoto.
                    </p>

                    <div className="space-y-4">
                        <div className="p-4 border border-red-100 bg-red-50 rounded-xl">
                            <h3 className="mb-1 font-bold text-red-700">
                                Himpunan "TIDAK BERPRESTASI" (Linear Turun)
                            </h3>
                            <p className="font-mono text-sm text-red-600">
                                Z = 100 - (α × 50)
                            </p>
                        </div>
                        <div className="p-4 border border-green-100 bg-green-50 rounded-xl">
                            <h3 className="mb-1 font-bold text-green-700">
                                Himpunan "BERPRESTASI" (Linear Naik)
                            </h3>
                            <p className="font-mono text-sm text-green-600">
                                Z = 50 + (α × 50)
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Panel 3: Rule Base */}
            <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
                <div className="flex items-center gap-2 p-6 border-b border-gray-100">
                    <IconLogicAnd className="text-amber-500" />
                    <h2 className="text-lg font-bold text-gray-900">
                        Basis Aturan (Rule Base IF-THEN)
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold tracking-wider text-gray-600 uppercase bg-gray-50">
                                <th className="w-16 px-6 py-4">ID</th>
                                <th className="px-6 py-4">Aturan (IF)</th>
                                <th className="w-48 px-6 py-4 text-center">
                                    Keputusan (THEN)
                                </th>
                            </tr>
                        </thead>
                        <tbody className="font-mono text-sm text-gray-700 divide-y divide-gray-100">
                            {rules.map((rule, idx) => (
                                <tr
                                    key={idx}
                                    className="transition hover:bg-gray-50/50"
                                >
                                    <td className="px-6 py-4 font-bold text-gray-400">
                                        {rule.id}
                                    </td>
                                    <td className="px-6 py-4 leading-relaxed text-blue-800">
                                        <span className="font-bold text-gray-900">
                                            IF
                                        </span>{" "}
                                        {rule.if}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span
                                            className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                                                rule.then === "BERPRESTASI"
                                                    ? "bg-green-50 text-green-700 border-green-200"
                                                    : "bg-red-50 text-red-700 border-red-200"
                                            }`}
                                        >
                                            {rule.then}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 text-xs text-center text-gray-500 border-t border-gray-100 bg-gray-50">
                    *Halaman ini bersifat informatif untuk menampilkan logika
                    operasional mesin SPK.
                </div>
            </div>
        </DashboardLayout>
    );
}
