"use client";

import { useState, useEffect } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { generateMockWeeklyData, MOCK_INTERVENTIONS } from "@/lib/mock";
import { ScoreCard } from "@/components/ScoreCard";
import { WeeklyChart } from "@/components/WeeklyChart";
import { Button } from "@/components/ui/Button";
import CheckInModal from "@/components/CheckInModal";
import { RecommendationCard } from "@/components/RecommendationCard";
import { Plus, LayoutDashboard, Sparkles } from "lucide-react";

import Container from "@/components/Container";

export default function JourneyPage() {
    const [isCheckInOpen, setIsCheckInOpen] = useState(false);
    const [weeklyData] = useState(generateMockWeeklyData());
    const [stats, setStats] = useLocalStorage("user_stats", {
        circadian: 78,
        dopamine: 62,
        stress: 45,
        recovery: 70
    });

    const handleSaveCheckIn = (data) => {
        // Logic sederhana simulasi update score
        const newStats = {
            circadian: Math.min(100, stats.circadian + (data.sleep > 7 ? 2 : -2)),
            dopamine: Math.min(100, stats.dopamine + (data.screenTime < 2 ? 5 : -5)),
            stress: Math.max(0, stats.stress + (data.mood > 3 ? -3 : 3)),
            recovery: stats.recovery
        };
        setStats(newStats);
    };

    return (
        <Container className="py-8">
            <div className="space-y-10">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary m-0">Wellness Journey</h1>
                        <p className="text-sm text-muted mt-2">Ringkasan kemajuan personal dan tren mingguan Anda.</p>
                    </div>
                    <Button
                        size="lg"
                        className="rounded-2xl gap-2 h-14 px-8 font-bold shadow-lg shadow-primary/20"
                        onClick={() => setIsCheckInOpen(true)}
                    >
                        <Plus className="w-5 h-5" />
                        Mulai Check-in
                    </Button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <ScoreCard
                        title="Circadian Alignment"
                        value={`${stats.circadian}%`}
                        trend={+4.2}
                        description="Berdasarkan konsistensi waktu tidur & paparan cahaya."
                    />
                    <ScoreCard
                        title="Dopamine Index"
                        value={`${stats.dopamine}%`}
                        trend={-2.1}
                        description="Indikasi penggunaan layar di malam hari & stimulus digital."
                    />
                    <ScoreCard
                        title="Stress Map"
                        value={stats.stress > 60 ? "High" : (stats.stress > 40 ? "Mod" : "Low")}
                        trend={-12}
                        description="Estimasi beban sistem saraf dari input harian."
                    />
                    <ScoreCard
                        title="Recovery Rate"
                        value={`${stats.recovery}%`}
                        trend={0}
                        description="Kecepatan detak jantung kembali ke kondisi istirahat."
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-surface border border-border rounded-3xl p-8">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-primary m-0">Weekly Trend</h3>
                                    <p className="text-xs text-muted m-0">Insight non-diagnostik 7 hari terakhir</p>
                                </div>
                                <div className="flex gap-2 bg-bg p-1 rounded-xl">
                                    <Button size="sm" variant="ghost" className="text-[10px] h-8 px-4 rounded-lg bg-white shadow-sm">Circadian</Button>
                                    <Button size="sm" variant="ghost" className="text-[10px] h-8 px-4 rounded-lg">Stress</Button>
                                </div>
                            </div>
                            <WeeklyChart data={weeklyData} dataKey="circadian" color="var(--primary)" />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4 text-accent-foreground" />
                            <h4 className="text-sm font-bold uppercase tracking-widest text-primary">Rekomendasi Hari Ini</h4>
                        </div>
                        <div className="space-y-4">
                            {MOCK_INTERVENTIONS.slice(0, 2).map((item) => (
                                <RecommendationCard key={item.id} recommendation={item} />
                            ))}
                            <Button variant="outline" className="w-full py-6 rounded-2xl border-dashed border-2 hover:border-primary/50 text-muted hover:text-primary">
                                Lihat Semua Intervensi
                            </Button>
                        </div>
                    </div>
                </div>

                <CheckInModal
                    isOpen={isCheckInOpen}
                    onClose={() => setIsCheckInOpen(false)}
                    onSave={handleSaveCheckIn}
                />
            </div>
        </Container>
    );
}
