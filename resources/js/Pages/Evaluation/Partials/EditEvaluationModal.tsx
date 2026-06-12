import { useForm } from "@inertiajs/react";
import { IconX, IconCheck } from "@tabler/icons-react";
import { useEffect } from "react";

interface EditProps {
    isOpen: boolean;
    onClose: () => void;
    student: any | null;
}

export default function EditEvaluationModal({
    isOpen,
    onClose,
    student,
}: EditProps) {
    const { data, setData, post, processing, errors, clearErrors } = useForm({
        nilai_raport: "",
        kehadiran: "",
        prestasi: "",
        organisasi: "",
    });

    useEffect(() => {
        if (student && student.evaluation && isOpen) {
            setData({
                nilai_raport: student.evaluation.nilai_raport.toString(),
                kehadiran: student.evaluation.kehadiran.toString(),
                prestasi: student.evaluation.prestasi.toString(),
                organisasi: student.evaluation.organisasi.toString(),
            });
            clearErrors();
        }
    }, [student, isOpen]);

    if (!isOpen || !student) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("evaluations.update", student.id), {
            onSuccess: () => onClose(),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative z-10 w-full max-w-md overflow-hidden duration-200 bg-white border border-gray-100 shadow-xl rounded-2xl animate-in fade-in zoom-in">
                {/* Tema Amber untuk Modal Edit */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-amber-50/30">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Edit Nilai Kriteria
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Siswa: {student.nama} ({student.nisn})
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 transition rounded-lg hover:text-gray-600 hover:bg-white"
                    >
                        <IconX size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Nilai Rata-rata Raport (0 - 100)
                        </label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            value={data.nilai_raport}
                            onChange={(e) =>
                                setData("nilai_raport", e.target.value)
                            }
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.nilai_raport && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.nilai_raport}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Persentase Kehadiran (%)
                        </label>
                        <input
                            type="number"
                            min="0"
                            max="100"
                            value={data.kehadiran}
                            onChange={(e) =>
                                setData("kehadiran", e.target.value)
                            }
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.kehadiran && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.kehadiran}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Tingkat Prestasi Tertinggi
                        </label>
                        <select
                            value={data.prestasi}
                            onChange={(e) =>
                                setData("prestasi", e.target.value)
                            }
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="1">Tidak Ada (Skor 1)</option>
                            <option value="2">Tingkat Sekolah (Skor 2)</option>
                            <option value="3">
                                Tingkat Kota/Kabupaten (Skor 3)
                            </option>
                            <option value="4">Tingkat Provinsi (Skor 4)</option>
                            <option value="5">Tingkat Nasional (Skor 5)</option>
                        </select>
                        {errors.prestasi && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.prestasi}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Keaktifan Organisasi
                        </label>
                        <select
                            value={data.organisasi}
                            onChange={(e) =>
                                setData("organisasi", e.target.value)
                            }
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="1">Tidak Aktif (Skor 1)</option>
                            <option value="2">Cukup Aktif (Skor 2)</option>
                            <option value="3">Aktif / Pengurus (Skor 3)</option>
                        </select>
                        {errors.organisasi && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.organisasi}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 mt-6 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 transition bg-gray-100 hover:bg-gray-200 rounded-xl"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-xl shadow-md shadow-amber-100 transition disabled:opacity-50"
                        >
                            <IconCheck size={18} />
                            {processing ? "Memperbarui..." : "Simpan Perubahan"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
