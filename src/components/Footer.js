"use strict";

import { cn } from "@/lib/utils";

export default function Footer() {
    return (
        <footer className="border-t bg-white/50 backdrop-blur-sm py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
                <div className="flex gap-4">
                    <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
                    <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
                </div>
                <div className="opacity-80">
                    &copy; {new Date().getFullYear()} Cobain Health. Premium Wellness Dashboard.
                </div>
            </div>
        </footer>
    );
}
