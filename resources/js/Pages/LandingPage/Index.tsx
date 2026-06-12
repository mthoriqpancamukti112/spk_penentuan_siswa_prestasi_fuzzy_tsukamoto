import { Head } from "@inertiajs/react";
import Navbar from "./Partials/Navbar";
import Hero from "./Partials/Hero";
import Features from "./Partials/Features";
import Footer from "./Partials/Footer";

export default function Index({ auth }: { auth: any }) {
    return (
        <div className="min-h-screen bg-white font-sans selection:bg-blue-500 selection:text-white">
            <Head title="Sistem Pendukung Keputusan - SMAN 7 Mataram" />

            <Navbar auth={auth} />

            <main>
                <Hero />
                <Features />
            </main>

            <Footer />
        </div>
    );
}
