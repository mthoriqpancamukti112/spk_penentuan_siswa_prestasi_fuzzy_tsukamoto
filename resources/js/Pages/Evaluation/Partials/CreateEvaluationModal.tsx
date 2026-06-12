import { useForm } from "@inertiajs/react";
import { IconX, IconDeviceFloppy } from "@tabler/icons-react";
import { useEffect } from "react";

interface CreateProps {
    isOpen: boolean;
    onClose: () => void;
    student: any | null;
}

export default function CreateEvaluationModal({
    isOpen,
    onClose,
    student,
}: CreateProps) {
    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            nilai_raport: "",
            kehadiran: "",
            prestasi: "",
            organisasi: "",
        });

    useEffect(() => {
        if (isOpen) {
            reset();
            clearErrors();
        }
    }, [isOpen]);

    if (!isOpen || !student) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("evaluations.update", student.id), {
            onSuccess: () => {
                reset();
                clearErrors();
                onClose();
            },
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative z-10 w-full max-w-md overflow-hidden duration-200 bg-white border border-gray-100 shadow-xl rounded-2xl animate-in fade-in zoom-in">
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-blue-50/30">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Input Nilai Kriteria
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
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-blue-500 focus:ring-blue-500"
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
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-blue-500 focus:ring-blue-500"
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
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-blue-500 focus:ring-blue-500"
                        >
                            <option value="">Pilih Tingkat Prestasi</option>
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
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-blue-500 focus:ring-blue-500"
                        >
                            <option value="">Pilih Keaktifan</option>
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
                            className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-100 transition disabled:opacity-50"
                        >
                            <IconDeviceFloppy size={18} />
                            {processing ? "Menyimpan..." : "Simpan Nilai"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
