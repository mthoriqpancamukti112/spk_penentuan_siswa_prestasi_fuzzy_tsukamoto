import { useForm } from "@inertiajs/react";
import { IconX, IconCheck } from "@tabler/icons-react";
import { useEffect } from "react";

interface EditProps {
    isOpen: boolean;
    onClose: () => void;
    student: any | null;
}

export default function EditStudentModal({
    isOpen,
    onClose,
    student,
}: EditProps) {
    const { data, setData, put, processing, errors, reset, clearErrors } =
        useForm({
            nisn: "",
            nama: "",
            jenis_kelamin: "",
            kelas: "",
            jurusan: "",
        });

    useEffect(() => {
        if (student && isOpen) {
            setData({
                nisn: student.nisn,
                nama: student.nama,
                jenis_kelamin: student.jenis_kelamin,
                kelas: student.kelas,
                jurusan: student.jurusan,
            });
            clearErrors();
        }
    }, [student, isOpen]);

    if (!isOpen || !student) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("students.update", student.id), {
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
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-amber-50/30">
                    <h3 className="text-lg font-bold text-gray-900">
                        Edit Data Siswa
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-1 text-gray-400 transition rounded-lg hover:text-gray-600 hover:bg-white"
                    >
                        <IconX size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Input fields persis sama dengan CreateModal */}
                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            NISN
                        </label>
                        <input
                            type="text"
                            maxLength={10}
                            value={data.nisn}
                            onChange={(e) => setData("nisn", e.target.value)}
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.nisn && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.nisn}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Nama Lengkap
                        </label>
                        <input
                            type="text"
                            value={data.nama}
                            onChange={(e) => setData("nama", e.target.value)}
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.nama && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.nama}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm font-semibold text-gray-700">
                            Jenis Kelamin
                        </label>
                        <select
                            value={data.jenis_kelamin}
                            onChange={(e) =>
                                setData("jenis_kelamin", e.target.value)
                            }
                            className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="L">Laki-laki</option>
                            <option value="P">Perempuan</option>
                        </select>
                        {errors.jenis_kelamin && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.jenis_kelamin}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-sm font-semibold text-gray-700">
                                Kelas
                            </label>
                            <select
                                value={data.kelas}
                                onChange={(e) =>
                                    setData("kelas", e.target.value)
                                }
                                className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                            >
                                <option value="X">X</option>
                                <option value="XI">XI</option>
                                <option value="XII">XII</option>
                            </select>
                            {errors.kelas && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.kelas}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 text-sm font-semibold text-gray-700">
                                Jurusan
                            </label>
                            <select
                                value={data.jurusan}
                                onChange={(e) =>
                                    setData("jurusan", e.target.value)
                                }
                                className="w-full text-sm border-gray-200 rounded-xl focus:border-amber-500 focus:ring-amber-500"
                            >
                                <option value="MIPA">MIPA</option>
                                <option value="IPS">IPS</option>
                                <option value="Bahasa">Bahasa</option>
                            </select>
                            {errors.jurusan && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errors.jurusan}
                                </p>
                            )}
                        </div>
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
