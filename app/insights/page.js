"use client";

import { generateMockWeeklyData } from "@/lib/mock";
import { WeeklyChart } from "@/components/WeeklyChart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { AlertCircle, Brain, Moon, Zap, Activity } from "lucide-react";

import Container from "@/components/Container";

export default function InsightsPage() {
    const weeklyData = generateMockWeeklyData();

    return (
        <Container className="py-8">
            <div className="space-y-12">
                <header>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary m-0">Platform Insights</h1>
                    <p className="text-sm text-muted mt-2">Data-driven analysis untuk optimalisasi kebiasaan Anda.</p>

                    <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-2xl flex gap-4 items-start max-w-2xl">
                        <AlertCircle className="w-5 h-5 text-accent-foreground shrink-0 mt-0.5" />
                        <p className="text-xs text-accent-foreground leading-relaxed m-0 font-medium">
                            <strong>Catatan Penting:</strong> Seluruh informasi yang ditampilkan di halaman ini bersifat
                            <span className="underline decoration-accent-foreground/30 underline-offset-2 mx-1">non-diagnostik</span>.
                            Cobain bukan alat medis dan tidak bertujuan mendiagnosis kondisi kesehatan mental. Hubungi profesional untuk diagnosis klinis.
                        </p>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <Card className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                                <Moon className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="m-0">Circadian Risk Detector</h3>
                        </div>
                        <WeeklyChart data={weeklyData} dataKey="circadian" color="var(--primary)" />
                        <div className="mt-6 space-y-4">
                            <p className="text-sm text-muted leading-relaxed">
                                Menganalisis sinkronisasi jadwal tidur Anda dengan ritme alami. Skor tinggi menunjukkan stabilitas jam biologis yang baik.
                            </p>
                            <Badge variant="secondary" className="px-3 py-1">Optimal: 7.5 - 8.5 Jam</Badge>
                        </div>
                    </Card>

                    <Card className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/5 flex items-center justify-center">
                                <Zap className="w-5 h-5 text-orange-500" />
                            </div>
                            <h3 className="m-0">Digital Dopamine Tracker</h3>
                        </div>
                        <WeeklyChart data={weeklyData} dataKey="dopamine" color="#f97316" />
                        <div className="mt-6 space-y-4">
                            <p className="text-sm text-muted leading-relaxed">
                                Memantau beban stimulus digital, terutama penggunaan perangkat di jam malam yang dapat menghambat produksi melatonin.
                            </p>
                            <div className="flex gap-2">
                                <Badge className="bg-orange-100 text-orange-700 border-orange-200">Alert: Night Usage</Badge>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-secondary/5 flex items-center justify-center">
                                <Activity className="w-5 h-5 text-secondary" />
                            </div>
                            <h3 className="m-0">Stress & Recovery Index</h3>
                        </div>
                        <WeeklyChart data={weeklyData} dataKey="stress" color="var(--secondary)" />
                        <div className="mt-6 space-y-4">
                            <p className="text-sm text-muted leading-relaxed">
                                Bukan diagnosis stres medis. Ini adalah perkiraan respons sistem saraf terhadap rutinitas harian berdasarkan laporan mood dan aktivitas.
                            </p>
                        </div>
                    </Card>

                    <Card className="bg-primary text-white p-8 border-none overflow-hidden relative">
                        <div className="relative z-10 space-y-6">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                                <Brain className="w-6 h-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-white mb-2">Insight Engine Pro</h3>
                                <p className="text-white/80 text-sm leading-relaxed">
                                    Buka analisis Digital Phenotyping untuk mendapatkan laporan korelasi mendalam antara penggunaan aplikasi dan pola kecemasan.
                                </p>
                            </div>
                            <button className="bg-accent text-primary font-bold px-6 py-3 rounded-xl hover:bg-accent/90 transition-colors">
                                Upgrade ke Premium
                            </button>
                        </div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -mr-20 -mt-20" />
                    </Card>
                </div>
            </div>
        </Container>
    );
}
