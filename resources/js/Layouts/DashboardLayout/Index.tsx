import { useState, PropsWithChildren } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface DashboardLayoutProps {
    user: any;
}

export default function DashboardLayout({
    user,
    children,
}: PropsWithChildren<DashboardLayoutProps>) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900 selection:bg-blue-500 selection:text-white">
            {/* Sidebar Component */}
            <Sidebar isSidebarOpen={isSidebarOpen} />

            {/* Overlay untuk mobile saat sidebar terbuka */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                <Navbar user={user} toggleSidebar={toggleSidebar} />

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {children}
                </main>

                <Footer />
            </div>
        </div>
    );
}
