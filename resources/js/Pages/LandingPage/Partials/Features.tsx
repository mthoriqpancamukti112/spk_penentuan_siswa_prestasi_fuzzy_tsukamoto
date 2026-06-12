import {
    IconBooks,
    IconCalendarStats,
    IconMedal,
    IconUsersGroup,
} from "@tabler/icons-react";
import { motion, Variants } from "framer-motion";

export default function Features() {
    // --- KONFIGURASI ANIMASI ---
    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 },
        },
    };

    const features = [
        {
            title: "Nilai Raport",
            description:
                "Penilaian berdasarkan rata-rata nilai akademik siswa sepanjang semester berjalan.",
            icon: <IconBooks size={28} stroke={1.5} />,
            color: "text-blue-600",
            bg: "bg-blue-50",
            border: "group-hover:border-blue-200",
        },
        {
            title: "Tingkat Kehadiran",
            description:
                "Persentase kedisiplinan dan absensi siswa dalam mengikuti kelas pembelajaran.",
            icon: <IconCalendarStats size={28} stroke={1.5} />,
            color: "text-cyan-600",
            bg: "bg-cyan-50",
            border: "group-hover:border-cyan-200",
        },
        {
            title: "Prestasi",
            description:
                "Penilaian pencapaian dari tingkat sekolah hingga tingkat kejuaraan nasional.",
            icon: <IconMedal size={28} stroke={1.5} />,
            color: "text-amber-500",
            bg: "bg-amber-50",
            border: "group-hover:border-amber-200",
        },
        {
            title: "Keaktifan Organisasi",
            description:
                "Keterlibatan dan peran aktif siswa dalam kegiatan ekstrakurikuler di sekolah.",
            icon: <IconUsersGroup size={28} stroke={1.5} />,
            color: "text-purple-600",
            bg: "bg-purple-50",
            border: "group-hover:border-purple-200",
        },
    ];

    return (
        <section
            id="features"
            className="relative py-24 overflow-hidden bg-gray-50"
        >
            {/* Dekorasi Latar Belakang */}
            <div className="absolute top-0 right-0 -translate-y-12 rounded-full pointer-events-none translate-x-1/3 w-96 h-96 bg-blue-100/40 blur-3xl"></div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8"
            >
                {/* Header Section */}
                <motion.div variants={fadeInUp} className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
                        Kriteria Penilaian SPK
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-600">
                        Sistem ini menggunakan 4 variabel kriteria utama yang
                        diproses menggunakan logika matematika Fuzzy Tsukamoto
                        untuk menghasilkan keputusan yang adil, transparan, dan
                        objektif.
                    </p>
                </motion.div>

                {/* Grid Fitur */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <motion.div
                            variants={fadeInUp}
                            key={index}
                            className={`group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${feature.border}`}
                        >
                            <div
                                className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                            >
                                {feature.icon}
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-gray-800">
                                {feature.title}
                            </h3>
                            <p className="leading-relaxed text-gray-600">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
