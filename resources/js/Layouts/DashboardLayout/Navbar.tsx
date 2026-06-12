import { Link } from "@inertiajs/react";
import { IconMenu2, IconUserCircle, IconLogout } from "@tabler/icons-react";
import { useState } from "react";

interface NavbarProps {
    user: any;
    toggleSidebar: () => void;
}

export default function Navbar({ user, toggleSidebar }: NavbarProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-40">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden focus:outline-none"
                >
                    <IconMenu2 size={24} />
                </button>
                <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">
                    Dashboard Admin
                </h2>
            </div>

            <div className="relative">
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition"
                >
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-gray-700 leading-none">
                            {user.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                            {user.email}
                        </p>
                    </div>
                    <IconUserCircle size={32} className="text-gray-400" />
                </button>

                {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 overflow-hidden">
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
                        >
                            <IconLogout size={18} />
                            Logout
                        </Link>
                    </div>
                )}
            </div>
        </header>
    );
}
