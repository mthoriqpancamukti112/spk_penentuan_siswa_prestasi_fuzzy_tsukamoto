import { useForm } from "@inertiajs/react";
import { IconAlertTriangle, IconTrash, IconX } from "@tabler/icons-react";

interface DeleteProps {
    isOpen: boolean;
    onClose: () => void;
    student: any | null;
}

export default function DeleteStudentModal({
    isOpen,
    onClose,
    student,
}: DeleteProps) {
    const { delete: destroy, processing } = useForm();

    if (!isOpen || !student) return null;

    const handleDelete = () => {
        destroy(route("students.destroy", student.id), {
            onSuccess: () => onClose(),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="relative z-10 w-full max-w-sm overflow-hidden duration-200 bg-white border border-gray-100 shadow-xl rounded-2xl animate-in fade-in zoom-in">
                <div className="p-6 text-center">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-red-600 bg-red-100 rounded-full">
                        <IconAlertTriangle size={32} />
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-gray-900">
                        Hapus Data Siswa
                    </h3>
                    <p className="mb-6 text-sm text-gray-500">
                        Apakah Anda yakin ingin menghapus data siswa <br />
                        <span className="font-bold text-gray-900">
                            "{student.nama}"
                        </span>
                        ? <br />
                        Tindakan ini tidak dapat dibatalkan.
                    </p>

                    <div className="flex w-full gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={processing}
                            className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition"
                        >
                            Batal
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={processing}
                            className="flex-1 flex justify-center items-center gap-1.5 px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-100 transition disabled:opacity-50"
                        >
                            <IconTrash size={18} />
                            {processing ? "Menghapus..." : "Ya, Hapus"}
                        </button>
                    </div>
                </div>

                {/* Tombol close di sudut kanan atas */}
                <button
                    onClick={onClose}
                    className="absolute p-1 text-gray-400 transition rounded-lg top-4 right-4 hover:text-gray-600 hover:bg-gray-50"
                >
                    <IconX size={20} />
                </button>
            </div>
        </div>
    );
}
