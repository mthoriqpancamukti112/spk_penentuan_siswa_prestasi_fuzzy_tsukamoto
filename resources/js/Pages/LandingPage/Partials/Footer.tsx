import { IconSchool } from "@tabler/icons-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <IconSchool size={24} className="text-blue-600" />
                    <span className="font-semibold text-gray-900">
                        SPK SMAN 7 Mataram
                    </span>
                </div>
                <p className="text-gray-500 text-sm text-center md:text-left">
                    &copy; {new Date().getFullYear()} Sistem Pendukung Keputusan
                    Berbasis Web. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
