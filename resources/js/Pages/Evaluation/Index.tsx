import { useState } from "react";
import DashboardLayout from "@/Layouts/DashboardLayout/Index";
import { Head } from "@inertiajs/react";
import { IconEdit, IconPlus } from "@tabler/icons-react";

// Import Modal yang sudah dipisah
import CreateEvaluationModal from "./Partials/CreateEvaluationModal";
import EditEvaluationModal from "./Partials/EditEvaluationModal";

interface EvaluationProps {
    students: any[];
    auth: any;
}

export default function Index({ students, auth }: EvaluationProps) {
    // State untuk masing-masing Modal
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

    // Handler buka modal
    const openCreateModal = (student: any) => {
        setSelectedStudent(student);
        setIsCreateOpen(true);
    };

    const openEditModal = (student: any) => {
        setSelectedStudent(student);
        setIsEditOpen(true);
    };

    const getPrestasiLabel = (score: number) => {
        const labels: Record<number, string> = {
            1: "Tidak Ada",
            2: "Sekolah",
            3: "Kota",
            4: "Provinsi",
            5: "Nasional",
        };
        return labels[score] || "-";
    };

    const getOrganisasiLabel = (score: number) => {
        const labels: Record<number, string> = {
            1: "Tidak Aktif",
            2: "Cukup Aktif",
            3: "Aktif",
        };
        return labels[score] || "-";
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Data Kriteria Penilaian" />

            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">
                    Data Kriteria Penilaian Siswa
                </h1>
                <p className="mt-1 text-gray-500">
                    Isi dan sesuaikan nilai parameter kriteria Fuzzy Tsukamoto
                    untuk setiap kandidat siswa berprestasi.
                </p>
            </div>

            <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-100 bg-gray-50/75">
                                <th className="px-6 py-4">No</th>
                                <th className="px-6 py-4">Nama Siswa</th>
                                <th className="px-6 py-4">Nilai Raport</th>
                                <th className="px-6 py-4">Kehadiran</th>
                                <th className="px-6 py-4">Prestasi</th>
                                <th className="px-6 py-4">Organisasi</th>
                                <th className="px-6 py-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
                            {students.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="py-8 font-medium text-center text-gray-400"
                                    >
                                        Data siswa kosong. Sila masukkan data
                                        siswa terlebih dahulu di menu Data
                                        Siswa.
                                    </td>
                                </tr>
                            ) : (
                                students.map((student, index) => (
                                    <tr
                                        key={student.id}
                                        className="transition-colors hover:bg-gray-50/50"
                                    >
                                        <td className="px-6 py-4 font-medium text-gray-500">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-semibold text-gray-900">
                                                {student.nama}
                                            </p>
                                            <p className="text-xs text-gray-500 font-mono mt-0.5">
                                                NISN: {student.nisn}
                                            </p>
                                        </td>

                                        {student.evaluation ? (
                                            <>
                                                <td className="px-6 py-4 font-semibold text-blue-600">
                                                    {
                                                        student.evaluation
                                                            .nilai_raport
                                                    }
                                                </td>
                                                <td className="px-6 py-4 font-medium text-cyan-600">
                                                    {
                                                        student.evaluation
                                                            .kehadiran
                                                    }
                                                    %
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 border border-amber-100">
                                                        {getPrestasiLabel(
                                                            student.evaluation
                                                                .prestasi,
                                                        )}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100">
                                                        {getOrganisasiLabel(
                                                            student.evaluation
                                                                .organisasi,
                                                        )}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {/* Tombol Edit memanggil openEditModal */}
                                                    <button
                                                        onClick={() =>
                                                            openEditModal(
                                                                student,
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-xl transition border border-amber-100"
                                                    >
                                                        <IconEdit size={14} />
                                                        Ubah Nilai
                                                    </button>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td
                                                    colSpan={4}
                                                    className="px-6 py-4 text-xs italic text-gray-400"
                                                >
                                                    <span className="inline-block px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 font-medium font-sans not-italic">
                                                        Belum Diisi
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {/* Tombol Input memanggil openCreateModal */}
                                                    <button
                                                        onClick={() =>
                                                            openCreateModal(
                                                                student,
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-sm shadow-blue-100"
                                                    >
                                                        <IconPlus size={14} />
                                                        Input Nilai
                                                    </button>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Inisialisasi Modal */}
            <CreateEvaluationModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                student={selectedStudent}
            />

            <EditEvaluationModal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                student={selectedStudent}
            />
        </DashboardLayout>
    );
}
