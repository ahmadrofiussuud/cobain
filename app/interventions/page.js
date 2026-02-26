"use client";

import { MOCK_INTERVENTIONS } from "@/lib/mock";
import { RecommendationCard } from "@/components/RecommendationCard";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, History, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

import Container from "@/components/Container";

export default function InterventionsPage() {
    return (
        <Container className="py-8">
            <div className="space-y-12">
                <header className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="max-w-xl">
                        <h1 className="text-primary m-0">Micro-Interventions</h1>
                        <p className="text-muted mt-2">
                            Tindakan terukur berdurasi 2–3 menit untuk menyeimbangkan kembali sistem internal Anda secara instan.
                        </p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                            <input
                                className="w-full bg-surface border rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="Cari intervensi..."
                            />
                        </div>
                        <Button variant="outline" size="sm" className="rounded-xl px-3">
                            <Filter className="w-4 h-4" />
                        </Button>
                    </div>
                </header>

                <section>
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-2 h-8 bg-accent rounded-full" />
                        <h2 className="text-2xl m-0">Saran Otomatis (Smart Nudge)</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <div className="bg-primary p-8 rounded-[32px] text-white flex flex-col md:flex-row gap-8 items-center overflow-hidden relative">
                                <div className="relative z-10 space-y-6 flex-1">
                                    <Badge className="bg-white/10 text-white border-white/20 px-3 py-1">Personalized Recommendation</Badge>
                                    <h3 className="text-white text-3xl mb-4 font-black">Waktunya Detoks Digital Sejenak.</h3>
                                    <p className="text-white/80 leading-relaxed mb-6">
                                        Sistem mendeteksi stimulasi dopamine tinggi dalam 2 jam terakhir. Kami merekomendasikan protokol pendinginan sekarang.
                                    </p>
                                    <div className="flex gap-4">
                                        <Button className="bg-accent text-primary px-8 py-3 font-bold rounded-xl h-12">Mulai Protokol</Button>
                                        <Button variant="ghost" className="text-white border border-white/20 px-6 h-12">Nanti</Button>
                                    </div>
                                </div>
                                <div className="relative z-10 w-48 h-48 bg-white/5 backdrop-blur-md rounded-[40px] border border-white/10 flex items-center justify-center flex-shrink-0 animate-pulse">
                                    <Sparkles className="w-20 h-20 text-accent/40" />
                                </div>
                                <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-[100px] -mr-40 -mt-40" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-bg border border-border rounded-3xl p-6 h-full flex flex-col justify-center text-center space-y-4">
                                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto">
                                    <History className="w-8 h-8 text-primary/40" />
                                </div>
                                <h4 className="font-bold text-primary">Baru Saja Dilakukan</h4>
                                <p className="text-xs text-muted">Belum ada intervensi yang diselesaikan hari ini.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-2 h-8 bg-primary rounded-full" />
                        <h2 className="text-2xl m-0">Library Intervensi</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_INTERVENTIONS.map((item) => (
                            <RecommendationCard key={item.id} recommendation={item} />
                        ))}
                    </div>
                </section>
            </div>
        </Container>
    );
}
