import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

const inter = Inter({
    subsets: ["latin"],
    variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: '--font-plus-jakarta',
});

export const metadata = {
    title: "Cobain - Premium Wellness Dashboard",
    description: "A professional approach to health journey and interventions.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased text-text bg-bg`}>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <main className="flex-1">
                        {children}
                    </main>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
