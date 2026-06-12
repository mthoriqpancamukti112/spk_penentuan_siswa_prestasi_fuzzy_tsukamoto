import { useEffect, FormEventHandler } from "react";
import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { IconSchool, IconLogin, IconArrowLeft } from "@tabler/icons-react";

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword?: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route("login"));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
            {/* Background Decoration (Sama dengan Landing Page) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-100/50 blur-3xl"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-cyan-100/50 blur-3xl"></div>
            </div>

            <Head title="Log in Admin - SPK SMAN 7 Mataram" />

            <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-gray-100 relative z-10">
                <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-600 text-white mb-6 shadow-lg shadow-blue-200">
                        <IconSchool size={32} />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                        Login Admin
                    </h2>
                    <p className="mt-3 text-sm text-gray-500">
                        Sistem Pendukung Keputusan <br /> SMAN 7 Mataram
                    </p>
                </div>

                {status && (
                    <div className="mb-4 font-medium text-sm text-green-600 bg-green-50 p-3 rounded-lg text-center">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="mt-8 space-y-6">
                    <div className="space-y-5">
                        <div>
                            <InputLabel
                                htmlFor="email"
                                value="Email"
                                className="text-gray-700 font-medium"
                            />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-colors bg-gray-50/50"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                            />
                            <InputError
                                message={errors.email}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <InputLabel
                                    htmlFor="password"
                                    value="Password"
                                    className="text-gray-700 font-medium"
                                />
                                {canResetPassword && (
                                    <Link
                                        href={route("password.request")}
                                        className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition-colors bg-gray-50/50"
                                autoComplete="current-password"
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                            />
                            <InputError
                                message={errors.password}
                                className="mt-2"
                            />
                        </div>
                    </div>

                    <div className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData("remember", e.target.checked)
                            }
                            className="text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        <span
                            className="ml-2 text-sm text-gray-600 select-none cursor-pointer"
                            onClick={() => setData("remember", !data.remember)}
                        >
                            Ingat saya di perangkat ini
                        </span>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <IconLogin size={20} />
                        {processing ? "Memproses..." : "Masuk ke Sistem"}
                    </button>

                    <div className="text-center pt-4 border-t border-gray-100">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors font-medium"
                        >
                            <IconArrowLeft size={16} />
                            Kembali ke Beranda
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
