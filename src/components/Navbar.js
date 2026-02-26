"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Diamond, Menu, X } from "lucide-react";

const NAV_ITEMS = [
    { label: "Beranda", href: "/" },
    { label: "Journey", href: "/journey" },
    { label: "Insights", href: "/insights" },
    { label: "Intervensi", href: "/interventions" },
    { label: "Care Hub", href: "/care" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Scroll Lock
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMenuOpen]);

    // ESC to close
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") setIsMenuOpen(false);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    return (
        <nav className="h-[72px] border-b bg-white/70 backdrop-blur-md sticky top-0 z-50 flex items-center">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full flex items-center justify-between">
                {/* Left: Logo */}
                <Link href="/" className="flex items-center gap-2 relative z-[60]">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        C
                    </div>
                    <span className="font-bold text-xl text-primary tracking-tight">Cobain</span>
                </Link>

                {/* Center: Navigation (Desktop Only) */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative text-sm font-medium transition-colors hover:text-primary py-1",
                                    isActive ? "text-primary" : "text-muted"
                                )}
                            >
                                {item.label}
                                {isActive && (
                                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Right: Actions & Mobile Toggle */}
                <div className="flex items-center gap-4 relative z-[60]">
                    <Button variant="outline" size="sm" className="hidden sm:flex gap-2 border-accent text-primary hover:bg-accent/10">
                        <Diamond className="h-3.5 w-3.5 fill-accent text-accent" />
                        Premium
                    </Button>

                    <div className="hidden md:flex items-center gap-3 pl-2 border-l">
                        <div className="flex flex-col items-end">
                            <span className="text-sm font-semibold leading-none">Ahmad</span>
                            <span className="text-[10px] text-secondary font-medium uppercase tracking-wider">Free Plan</span>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center overflow-hidden">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                                alt="Ahmad"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="p-2 md:hidden text-primary focus:outline-none"
                        aria-label="Toggle Menu"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer & Overlay */}
            {/* Background Overlay - Darker and Blurrier */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 md:hidden z-[110]",
                    isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Drawer Panel - Solid Background and High Z-Index */}
            <div
                className={cn(
                    "fixed top-0 right-0 w-[86%] max-w-[320px] h-screen bg-[#F6F0F0] shadow-2xl transition-transform duration-300 ease-in-out md:hidden z-[120] flex flex-col p-8",
                    isMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm">C</div>
                        <span className="font-bold text-xl text-primary tracking-tight">Cobain</span>
                    </div>
                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="p-2 -mr-2 text-muted hover:text-primary transition-colors"
                        aria-label="Tutup Menu"
                    >
                        <X className="w-7 h-7" />
                    </button>
                </div>

                <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={cn(
                                    "text-xl font-bold py-4 border-b border-primary/5 flex items-center justify-between transition-all",
                                    isActive ? "text-primary translate-x-1" : "text-muted hover:text-primary"
                                )}
                            >
                                <span>{item.label}</span>
                                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-8 space-y-6 pt-10 border-t border-primary/10">
                    <div className="bg-white/80 backdrop-blur-sm border border-primary/5 p-4 rounded-3xl flex items-center gap-4 shadow-sm">
                        <div className="w-14 h-14 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center overflow-hidden shrink-0">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
                                alt="Ahmad"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-base font-bold text-primary leading-tight">Ahmad</span>
                            <span className="text-[10px] text-secondary font-semibold uppercase tracking-widest">Free Plan</span>
                        </div>
                    </div>
                    <Button className="w-full h-16 rounded-[22px] gap-3 bg-accent text-primary hover:bg-accent/90 shadow-xl shadow-accent/20 border-none font-bold text-base transition-transform active:scale-95">
                        <Diamond className="h-6 w-6 fill-primary text-primary" />
                        Upgrade Premium
                    </Button>
                </div>
            </div>
        </nav>
    );
}
