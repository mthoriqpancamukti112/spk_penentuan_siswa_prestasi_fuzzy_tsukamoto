import { Link } from "@inertiajs/react";
import { IconSchool, IconLogin } from "@tabler/icons-react";

export default function Navbar({ auth }: { auth: any }) {
    return (
        <nav className="fixed top-0 z-50 w-full transition-all border-b shadow-sm bg-white/70 backdrop-blur-xl border-gray-200/50">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo & Title */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="p-2.5 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl text-white shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-300">
                            <IconSchool size={26} stroke={1.5} />
                        </div>
                        <span className="hidden text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700 sm:block">
                            SPK SMAN 7
                        </span>
                    </Link>

                    {/* Navigation Actions */}
                    <div className="flex items-center gap-6">
                        {auth?.user ? (
                            <Link
                                href={route("dashboard")}
                                className="font-bold text-gray-700 transition hover:text-blue-600"
                            >
                                Buka Dashboard &rarr;
                            </Link>
                        ) : (
                            <Link
                                href={route("login")}
                                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2.5 rounded-full font-bold hover:opacity-90 transition-all duration-300 shadow-lg shadow-blue-500/30 hover:scale-105"
                            >
                                <IconLogin size={20} stroke={2} />
                                <span>Login Admin</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
