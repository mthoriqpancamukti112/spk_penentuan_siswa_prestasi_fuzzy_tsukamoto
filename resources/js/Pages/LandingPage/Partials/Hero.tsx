import {
    IconTrophy,
    IconArrowRight,
    IconLogicAnd,
    IconSchool,
    IconUsers,
    IconCpu,
    IconStar,
    IconDeviceAnalytics,
    IconMathFunction,
    IconFileCertificate,
    IconCheck,
    IconReportAnalytics,
    IconTrendingUp,
} from "@tabler/icons-react";
import { motion, Variants } from "framer-motion";

export default function Hero() {
    // --- KONFIGURASI ANIMASI FRAMER MOTION ---
    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" },
        },
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    // Konfigurasi icon melayang di sebelah kanan
    const floatingIcons = [
        { Icon: IconStar, left: "5%", delay: "0s", duration: "12s", size: 48 },
        {
            Icon: IconLogicAnd,
            left: "20%",
            delay: "4s",
            duration: "15s",
            size: 64,
        },
        {
            Icon: IconMathFunction,
            left: "35%",
            delay: "1s",
            duration: "10s",
            size: 56,
        },
        {
            Icon: IconFileCertificate,
            left: "50%",
            delay: "7s",
            duration: "14s",
            size: 40,
        },
        {
            Icon: IconUsers,
            left: "65%",
            delay: "2s",
            duration: "11s",
            size: 48,
        },
        {
            Icon: IconReportAnalytics,
            left: "80%",
            delay: "5s",
            duration: "13s",
            size: 56,
        },
        {
            Icon: IconTrendingUp,
            left: "90%",
            delay: "8s",
            duration: "10s",
            size: 40,
        },
        {
            Icon: IconCheck,
            left: "15%",
            delay: "6s",
            duration: "14s",
            size: 64,
        },
        {
            Icon: IconTrophy,
            left: "30%",
            delay: "3s",
            duration: "11s",
            size: 48,
        },
        { Icon: IconCpu, left: "45%", delay: "9s", duration: "15s", size: 40 },
        {
            Icon: IconSchool,
            left: "70%",
            delay: "0.5s",
            duration: "12s",
            size: 56,
        },
        {
            Icon: IconDeviceAnalytics,
            left: "85%",
            delay: "6.5s",
            duration: "13s",
            size: 48,
        },
    ];

    return (
        <section className="relative flex flex-col justify-center pt-32 pb-20 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-cyan-900 lg:pt-40 lg:pb-20 min-h-[90vh]">
            {/* 1. Grid Pattern Latar Belakang */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                }}
            ></motion.div>

            {/* 2. Efek Latar Belakang Glow */}
            <div
                className="absolute inset-x-0 top-0 z-0 overflow-hidden pointer-events-none transform-gpu blur-3xl"
                aria-hidden="true"
            >
                <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-cyan-400 to-blue-500 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
            </div>

            {/* KONTEN UTAMA HERO */}
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="relative z-10 flex flex-col items-center justify-between w-full gap-12 px-4 mx-auto max-w-7xl lg:flex-row sm:px-6"
            >
                {/* BAGIAN KIRI: TEKS */}
                <div className="flex-1 w-full max-w-2xl -mt-12 space-y-6 text-center lg:text-left lg:-mt-24">
                    <motion.div
                        variants={fadeInUp}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-cyan-200 font-medium text-sm border border-white/20 backdrop-blur-md"
                    >
                        <IconTrophy size={16} />
                        <span>Sistem Pendukung Keputusan Berbasis Web</span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]"
                    >
                        Penentuan Siswa Berprestasi{" "}
                        <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200 drop-shadow-sm">
                            Metode Fuzzy Tsukamoto
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="mx-auto text-lg leading-relaxed text-blue-100 lg:mx-0 md:text-xl drop-shadow-md"
                    >
                        Sistem cerdas untuk membantu sekolah dalam mengevaluasi
                        dan menentukan siswa berprestasi secara objektif dan
                        akurat pada studi kasus SMAN 7 Mataram.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="flex justify-center gap-4 lg:justify-start"
                    >
                        <a
                            href="#features"
                            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-blue-800 transition-all duration-300 bg-white border border-transparent rounded-full shadow-lg shadow-cyan-900/50 hover:bg-gray-50 hover:-translate-y-1 active:translate-y-0"
                        >
                            Pelajari Sistem
                            <IconArrowRight size={20} />
                        </a>
                    </motion.div>
                </div>

                {/* BAGIAN KANAN: EFEK ICON MELAYANG (Hidden di Mobile) */}
                <motion.div
                    variants={fadeInUp}
                    className="relative justify-end flex-1 hidden w-full lg:flex min-h-[500px]"
                >
                    <div
                        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
                        style={{
                            maskImage:
                                "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
                            WebkitMaskImage:
                                "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)",
                        }}
                    >
                        {floatingIcons.map((item, index) => (
                            <div
                                key={index}
                                className="absolute -bottom-[100px] flex items-center justify-center text-cyan-100 bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl animate-float-up-icons"
                                style={{
                                    left: item.left,
                                    width: item.size,
                                    height: item.size,
                                    animationDuration: item.duration,
                                    animationDelay: item.delay,
                                }}
                            >
                                <item.Icon
                                    size={item.size * 0.5}
                                    stroke={1.5}
                                />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            {/* 3. ANIMASI GELOMBANG CSS (Bottom Border) */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-[1px] left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none"
            >
                <svg
                    className="relative block w-full h-[60px] sm:h-[100px] md:h-[150px]"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 24 150 28"
                    preserveAspectRatio="none"
                    shapeRendering="auto"
                >
                    <defs>
                        <path
                            id="gentle-wave"
                            d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
                        />
                    </defs>
                    <g className="animated-waves">
                        <use
                            href="#gentle-wave"
                            x="48"
                            y="0"
                            fill="rgba(255,255,255,0.1)"
                        />
                        <use
                            href="#gentle-wave"
                            x="48"
                            y="3"
                            fill="rgba(255,255,255,0.3)"
                        />
                        <use
                            href="#gentle-wave"
                            x="48"
                            y="5"
                            fill="rgba(255,255,255,0.6)"
                        />
                        {/* Base ombak berwarna putih karena background Index.tsx adalah bg-white */}
                        <use href="#gentle-wave" x="48" y="7" fill="#ffffff" />
                    </g>
                </svg>
            </motion.div>

            {/* GLOBAL CSS UNTUK KEYFRAMES */}
            <style>{`
                .animated-waves > use { animation: move-forever 25s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite; }
                .animated-waves > use:nth-child(1) { animation-delay: -2s; animation-duration: 7s; }
                .animated-waves > use:nth-child(2) { animation-delay: -3s; animation-duration: 10s; }
                .animated-waves > use:nth-child(3) { animation-delay: -4s; animation-duration: 13s; }
                .animated-waves > use:nth-child(4) { animation-delay: -5s; animation-duration: 20s; }
                @keyframes move-forever { 0% { transform: translate3d(-90px, 0, 0); } 100% { transform: translate3d(85px, 0, 0); } }

                @keyframes float-up-icons {
                    0% { transform: translateY(100px) rotate(0deg); }
                    50% { transform: translateY(-300px) rotate(10deg); }
                    100% { transform: translateY(-700px) rotate(-5deg); }
                }
                .animate-float-up-icons { animation: float-up-icons linear infinite; }
            `}</style>
        </section>
    );
}
