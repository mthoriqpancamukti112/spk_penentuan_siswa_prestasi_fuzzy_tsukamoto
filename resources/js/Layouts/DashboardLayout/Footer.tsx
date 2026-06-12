export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-4 px-6 mt-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-500">
                <p>
                    &copy; {new Date().getFullYear()} SMAN 7 Mataram. All rights
                    reserved.
                </p>
                <p>Sistem Pendukung Keputusan v1.0</p>
            </div>
        </footer>
    );
}
