import DashboardLayout from "@/Layouts/DashboardLayout/Index";
import { Head, Link } from "@inertiajs/react";
import {
    IconUsers,
    IconTrophy,
    IconChartPie,
    IconArrowRight,
} from "@tabler/icons-react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

interface DashboardProps {
    auth: any;
    stats: {
        totalSiswa: number;
        sudahDihitung: number;
        kandidat: number;
    };
    chartData: { name: string; value: number; color: string }[];
}

export default function Dashboard({ auth, stats, chartData }: DashboardProps) {
    // Helper tooltip kustom untuk grafik
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="p-3 text-sm bg-white border border-gray-100 shadow-lg rounded-xl">
                    <p className="font-bold text-gray-900">{payload[0].name}</p>
                    <p className="text-gray-600">
                        Jumlah:{" "}
                        <span className="font-bold text-blue-600">
                            {payload[0].value} Siswa
                        </span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Dashboard" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Selamat Datang, {auth.user.name} 👋
                </h1>
                <p className="mt-1 text-gray-500">
                    Ringkasan data Sistem Pendukung Keputusan SMAN 7 Mataram
                    hari ini.
                </p>
            </div>

            {/* Statistik Cards */}
            <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-3">
                <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <div className="p-4 text-blue-600 rounded-xl bg-blue-50">
                        <IconUsers size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Total Siswa Terdaftar
                        </p>
                        <p className="text-2xl font-bold text-gray-900">
                            {stats.totalSiswa}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <div className="p-4 rounded-xl bg-amber-50 text-amber-500">
                        <IconTrophy size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Kandidat Berprestasi
                        </p>
                        <p className="text-2xl font-bold text-gray-900">
                            {stats.kandidat}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <div className="p-4 rounded-xl bg-emerald-50 text-emerald-600">
                        <IconChartPie size={28} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">
                            Siswa Sudah Diproses
                        </p>
                        <p className="text-2xl font-bold text-gray-900">
                            {stats.sudahDihitung} / {stats.totalSiswa}
                        </p>
                    </div>
                </div>
            </div>

            {/* Area Grafik dan Action */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Panel Grafik Recharts */}
                <div className="p-6 bg-white border border-gray-100 shadow-sm lg:col-span-2 rounded-2xl">
                    <h3 className="mb-6 text-lg font-bold text-gray-800">
                        Distribusi Hasil Rekomendasi
                    </h3>

                    {stats.sudahDihitung > 0 ? (
                        <div className="w-full h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={110}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center border border-gray-200 border-dashed h-72 bg-gray-50 rounded-xl">
                            <IconChartPie
                                size={48}
                                className="mb-3 text-gray-300"
                            />
                            <p className="font-medium text-gray-500">
                                Belum ada data grafik.
                            </p>
                            <p className="mt-1 text-sm text-gray-400">
                                Lakukan perhitungan SPK terlebih dahulu.
                            </p>
                        </div>
                    )}
                </div>

                {/* Panel Jalan Pintas / Quick Actions */}
                <div className="flex flex-col p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <h3 className="mb-4 text-lg font-bold text-gray-800">
                        Jalan Pintas
                    </h3>

                    <div className="flex-1 space-y-3">
                        <Link
                            href={route("students.index")}
                            className="flex items-center justify-between p-4 transition border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 group"
                        >
                            <span className="font-semibold text-gray-700 group-hover:text-blue-700">
                                1. Tambah Data Siswa
                            </span>
                            <IconArrowRight
                                size={18}
                                className="text-gray-400 group-hover:text-blue-600"
                            />
                        </Link>

                        <Link
                            href={route("evaluations.index")}
                            className="flex items-center justify-between p-4 transition border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 group"
                        >
                            <span className="font-semibold text-gray-700 group-hover:text-blue-700">
                                2. Input Nilai Kriteria
                            </span>
                            <IconArrowRight
                                size={18}
                                className="text-gray-400 group-hover:text-blue-600"
                            />
                        </Link>

                        <Link
                            href={route("rankings.index")}
                            className="flex items-center justify-between p-4 transition border border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 group"
                        >
                            <span className="font-semibold text-gray-700 group-hover:text-blue-700">
                                3. Lihat Hasil & Ranking
                            </span>
                            <IconArrowRight
                                size={18}
                                className="text-gray-400 group-hover:text-blue-600"
                            />
                        </Link>
                    </div>

                    <div className="p-4 mt-6 text-sm text-white bg-gray-900 rounded-xl">
                        <p className="mb-1 font-bold">
                            Status Sistem:{" "}
                            <span className="text-green-400">Siap</span>
                        </p>
                        <p className="text-gray-400">
                            Metode Fuzzy Tsukamoto berjalan normal.
                        </p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
