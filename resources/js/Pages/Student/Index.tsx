import { useState } from "react";
import DashboardLayout from "@/Layouts/DashboardLayout/Index";
import { Head } from "@inertiajs/react";
import { IconUserPlus, IconEdit, IconTrash } from "@tabler/icons-react";

// Import ketiga Modal
import CreateStudentModal from "./Partials/CreateStudentModal";
import EditStudentModal from "./Partials/EditStudentModal";
import DeleteStudentModal from "./Partials/DeleteStudentModal";

interface StudentProps {
    students: any[];
    auth: any;
}

export default function Index({ students, auth }: StudentProps) {
    // State untuk masing-masing Modal
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [editStudent, setEditStudent] = useState<any | null>(null);

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleteStudent, setDeleteStudent] = useState<any | null>(null);

    // Handler Buka Modal
    const openEditModal = (student: any) => {
        setEditStudent(student);
        setIsEditOpen(true);
    };

    const openDeleteModal = (student: any) => {
        setDeleteStudent(student);
        setIsDeleteOpen(true);
    };

    return (
        <DashboardLayout user={auth.user}>
            <Head title="Data Siswa" />

            <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Data Identitas Siswa
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Kelola data profil siswa SMAN 7 Mataram sebelum
                        penilaian kriteria dilakukan.
                    </p>
                </div>
                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100 text-sm"
                >
                    <IconUserPlus size={18} />
                    Tambah Siswa
                </button>
            </div>

            {/* Tabel Data Siswa */}
            <div className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-xs font-bold tracking-wider text-gray-600 uppercase border-b border-gray-100 bg-gray-50/75">
                                <th className="px-6 py-4">No</th>
                                <th className="px-6 py-4">NISN</th>
                                <th className="px-6 py-4">Nama Lengkap</th>
                                <th className="px-6 py-4">L/P</th>
                                <th className="px-6 py-4">Kelas</th>
                                <th className="px-6 py-4">Jurusan</th>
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
                                        Belum ada data siswa. Silakan klik
                                        tombol "Tambah Siswa".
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
                                        <td className="px-6 py-4 font-mono font-semibold text-gray-900">
                                            {student.nisn}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {student.nama}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                                                    student.jenis_kelamin ===
                                                    "L"
                                                        ? "bg-blue-50 text-blue-600"
                                                        : "bg-pink-50 text-pink-600"
                                                }`}
                                            >
                                                {student.jenis_kelamin}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {student.kelas}
                                        </td>
                                        <td className="px-6 py-4">
                                            {student.jurusan}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        openEditModal(student)
                                                    }
                                                    className="p-2 text-gray-500 transition hover:text-amber-500 hover:bg-amber-50 rounded-xl"
                                                    title="Edit Data"
                                                >
                                                    <IconEdit size={18} />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        openDeleteModal(student)
                                                    }
                                                    className="p-2 text-gray-500 transition hover:text-red-600 hover:bg-red-50 rounded-xl"
                                                    title="Hapus Data"
                                                >
                                                    <IconTrash size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Inisialisasi Ketiga Modal */}
            <CreateStudentModal
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
            />

            <EditStudentModal
                isOpen={isEditOpen}
                onClose={() => setIsEditOpen(false)}
                student={editStudent}
            />

            <DeleteStudentModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                student={deleteStudent}
            />
        </DashboardLayout>
    );
}
