import { Link } from "@inertiajs/react";
import {
    IconLayoutDashboard,
    IconUsers,
    IconAdjustmentsHorizontal,
    IconLogicAnd,
    IconTrophy,
} from "@tabler/icons-react";

interface SidebarProps {
    isSidebarOpen: boolean;
}

export default function Sidebar({ isSidebarOpen }: SidebarProps) {
    const menuItems = [
        {
            name: "Dashboard",
            href: route("dashboard"),
            icon: <IconLayoutDashboard size={20} />,
            active: route().current("dashboard"),
        },
        {
            name: "Data Siswa",
            href: route("students.index"),
            icon: <IconUsers size={20} />,
            active: route().current("students.*"),
        },
        {
            name: "Data Kriteria",
            href: route("evaluations.index"),
            icon: <IconAdjustmentsHorizontal size={20} />,
            active: route().current("evaluations.*"),
        },
        {
            name: "Rule Fuzzy",
            href: route("rules.index"),
            icon: <IconLogicAnd size={20} />,
            active: route().current("rules.*"),
        },
        {
            name: "Hasil Ranking",
            href: route("rankings.index"),
            icon: <IconTrophy size={20} />,
            active: route().current("rankings.*"),
        },
    ];

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
            <Link
                href="/"
                className="flex items-center justify-center h-16 px-6 transition border-b border-gray-100 hover:bg-gray-50"
            >
                <span className="text-xl font-bold tracking-tight text-gray-900">
                    SPK <span className="text-blue-600">Tsukamoto</span>
                </span>
            </Link>

            <div className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
                <div className="px-3 mt-2 mb-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Menu Utama
                </div>
                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium ${
                            item.active
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </Link>
                ))}
            </div>
        </aside>
    );
}
