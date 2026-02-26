"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import Container from "@/components/Container";
import {
    Heart,
    Activity,
    LineChart,
    ShieldCheck,
    ArrowRight,
    Zap,
    Moon,
    Sun,
    Brain,
    Flame,
    CheckCircle2,
    Play,
    Sparkles,
    Bot
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

export default function LandingPage() {
    return (
        <div className="flex flex-col">
            {/* HERO SECTION - Full Bleed */}
            <section className="relative w-full overflow-hidden min-h-[620px] md:min-h-[640px] lg:min-h-[720px] flex items-center pt-[72px] pb-16 lg:py-20">
                {/* Background Image & Overlays */}
                <div className="absolute inset-0 z-0 h-full">
                    <img
                        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000"
                        alt="Yoga Meditation"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Fixed Tint Overlay (68%) */}
                    <div className="absolute inset-0 bg-[#25671F]/68" />
                    {/* Gradient Overlay (78% to 42%) */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#25671F]/78 to-[#25671F]/42" />
                </div>

                <div className="relative z-10 w-full pt-10 md:pt-0">
                    <div className="mx-auto max-w-[1180px] px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                            {/* Left Content (7/12) */}
                            <div className="lg:col-span-7">
                                <Badge className="bg-white/10 text-white border-white/20 px-3 py-1 mb-6 backdrop-blur-md">
                                    <Sparkles className="w-3.5 h-3.5 mr-2 text-accent" />
                                    Satu langkah menuju wellness
                                </Badge>

                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight text-white drop-shadow-sm">
                                    Pulihkan Ritme, <br />
                                    Bangun <span className="text-accent italic">Fokus</span>.
                                </h1>

                                <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
                                    Pantau sirkadian, pemulihan stres, dan pola digital Anda—sebagai insight non-diagnostik untuk kebiasaan yang lebih sehat.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3 mb-10">
                                    <Button className="bg-accent text-primary hover:bg-accent/90 px-8 py-6 text-lg font-bold rounded-2xl w-full sm:w-auto shadow-xl shadow-accent/20">
                                        Mulai Check-in
                                    </Button>
                                    <Button variant="outline" className="text-white hover:bg-white/10 px-8 py-6 text-lg font-bold border-white/30 rounded-2xl w-full sm:w-auto backdrop-blur-sm transition-all focus:ring-0">
                                        Lihat Journey
                                    </Button>
                                </div>

                                {/* Trust Cues */}
                                <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/10">
                                    {[
                                        { label: "Review Klinis", icon: CheckCircle2 },
                                        { label: "Data Privat", icon: ShieldCheck },
                                        { label: "Bebas Iklan", icon: Activity }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2 text-white/70 text-sm font-medium">
                                            <item.icon className="w-4 h-4 text-accent" />
                                            {item.label}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Panel (5/12) - Glass Panel */}
                            <div className="lg:col-span-5 flex justify-center lg:justify-end">
                                <div className="w-full max-w-[520px] bg-[#f6f0f01a] border border-[#f6f0f038] backdrop-blur-[18px] rounded-[22px] p-[24px] lg:p-[26px] shadow-2xl">
                                    <div className="flex justify-between items-center mb-6">
                                        <h4 className="text-white font-bold m-0 flex items-center gap-2 text-lg">
                                            <Activity className="w-5 h-5 text-accent" />
                                            Ringkasan Sesi
                                        </h4>
                                        <Badge variant="secondary" className="bg-accent/20 text-accent border-none text-[10px] uppercase tracking-widest font-bold h-6">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2 animate-pulse" />
                                            Check-in Hari Ini
                                        </Badge>
                                    </div>

                                    <div className="space-y-4 lg:gap-4 flex flex-col">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-white/70 font-bold uppercase tracking-wider">
                                                <span>Circadian Alignment</span>
                                                <span className="text-accent">82%</span>
                                            </div>
                                            <Progress value={82} className="h-1.5 bg-white/10" />
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-xs text-white/70 font-bold uppercase tracking-wider">
                                                <span>Stress Recovery</span>
                                                <span className="text-accent">64%</span>
                                            </div>
                                            <Progress value={64} className="h-1.5 bg-white/10" />
                                        </div>

                                        {/* Recommendation Item */}
                                        <div className="bg-[#f6f0f01a] border border-[#f6f0f024] p-4 rounded-xl space-y-2 mt-2 group hover:bg-[#f6f0f026] transition-all cursor-pointer">
                                            <div className="flex items-center gap-2 text-[10px] font-black text-accent uppercase tracking-[0.15em]">
                                                <Zap className="w-3.5 h-3.5 fill-accent" />
                                                Rekomendasi Micro-Intervention
                                            </div>
                                            <h5 className="text-white font-bold m-0 text-sm group-hover:text-accent transition-colors">Latihan Pernapasan Kotak (4-4-4-4)</h5>
                                            <div className="flex items-center gap-2 text-[10px] text-white/50 font-medium">
                                                <Sparkles className="w-3 h-3 text-accent" />
                                                Durasi: 2–3 Menit
                                            </div>
                                        </div>

                                        <Link href="/journey" className="flex items-center justify-between text-white/70 hover:text-accent text-xs font-bold pt-4 transition-colors group">
                                            Informasi Journey Selengkapnya
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="py-24">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <Badge variant="outline" className="border-accent text-accent-foreground mb-4 px-4 py-1">Scientific Methodology</Badge>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">6 Pilar Pemulihan Digital.</h2>
                        <p className="text-muted text-lg">Platform kami mengintegrasikan teknologi dan psikologi untuk menyeimbangkan ritme sistem saraf Anda.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "AI Companion", desc: "Copilot berbasis CBT & Mindfulness untuk membantu navigasi krisis emosional ringan secara instan.", icon: Bot },
                            { title: "Hybrid Care Hub", desc: "Sistem dukungan berlapis mulai dari asisten AI hingga koneksi profesional berlisensi.", icon: ShieldCheck },
                            { title: "Phenotyping Engine", desc: "Insight mendalam mengenai perilaku digital Anda untuk mendeteksi risiko kecemasan dini.", icon: Activity },
                            { title: "Circadian Detector", desc: "Lacak konsistensi waktu tidur dan paparan cahaya untuk ritme tubuh yang lebih alami.", icon: Moon },
                            { title: "Recovery Index", desc: "Ukur seberapa cepat sistem saraf Anda kembali tenang setelah lonjakan stres.", icon: Zap },
                            { title: "Micro-Intervention", desc: "Rekomendasi tindakan cerdas 2 menit untuk menyeimbangkan neurotransmiter harian.", icon: Sparkles }
                        ].map((feature, i) => (
                            <Card key={i} className="p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-border group hover:border-primary/20">
                                <div className="w-16 h-16 bg-primary/5 rounded-[22px] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                    <feature.icon className="w-8 h-8 text-primary shadow-sm" />
                                </div>
                                <h3 className="m-0 text-primary mb-4 font-bold">{feature.title}</h3>
                                <p className="text-sm text-muted leading-relaxed m-0">{feature.desc}</p>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>

            {/* PROCESS SECTION */}
            <section className="bg-primary/5 py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <Badge className="mb-4">Alur Kerja</Badge>
                            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-8">Empat Langkah Menuju <br />Keseimbangan</h2>
                            <div className="space-y-12">
                                {[
                                    { step: "01", title: "Amati Rutinitas", desc: "Kami menganalisis pola tidur, aktivitas, dan data biometrik dasar Anda." },
                                    { step: "02", title: "Check-in Harian", desc: "Sesi kilat untuk mencatat kondisi mental dan emosional pagi dan malam hari." },
                                    { step: "03", title: "Terima Intervensi", desc: "Dapatkan saran personal berdasarkan data aktual yang masuk setiap saat." },
                                    { step: "04", title: "Evolusi Journey", desc: "Lihat perubahan jangka panjang dan bangun kebiasaan yang lebih berkelanjutan." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <span className="text-4xl font-extrabold text-primary/10 group-hover:text-accent transition-colors leading-none">{item.step}</span>
                                        <div>
                                            <h4 className="text-lg font-bold text-primary mb-2 m-0">{item.title}</h4>
                                            <p className="text-muted text-sm m-0">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <Card className="p-0 overflow-hidden border-none shadow-3xl rounded-[40px]">
                                <img
                                    src="https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=1000"
                                    alt="Health Dashboard App"
                                    className="w-full grayscale hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
                            </Card>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent rounded-full blur-[80px] opacity-40 animate-pulse" />
                        </div>
                    </div>
                </Container>
            </section>

            {/* PREVIEW SECTION */}
            <section className="py-24">
                <Container>
                    <div className="text-center mb-16">
                        <Badge variant="accent" className="mb-4">Data Analytics</Badge>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-primary m-0">Preview Insights</h2>
                        <p className="text-muted mt-4 text-lg">Transparansi data di setiap langkah perjalanan Anda.</p>
                    </div>

                    <Card className="max-w-4xl mx-auto overflow-hidden p-0 border-none shadow-2xl rounded-[32px]">
                        <div className="p-8 border-b bg-bg flex flex-col md:flex-row justify-between gap-4">
                            <div>
                                <h3 className="text-primary mb-1 font-bold">Wellness Score Index</h3>
                                <p className="text-xs text-muted">Weekly performance comparison</p>
                            </div>
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" className="text-[10px] px-3 h-8">Weekly</Button>
                                <Button size="sm" className="text-[10px] px-3 h-8 bg-primary text-white">Monthly</Button>
                            </div>
                        </div>

                        <div className="h-[350px] w-full p-4 bg-white/50">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#25671F" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#25671F" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: "#666666" }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: "#666666" }}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="score"
                                        stroke="#25671F"
                                        strokeWidth={4}
                                        fillOpacity={1}
                                        fill="url(#colorScore)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="p-8 bg-bg grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border">
                            <div>
                                <div className="text-primary font-extrabold text-3xl">+12.4%</div>
                                <div className="text-muted text-[10px] uppercase font-bold tracking-widest mt-2">Stamina Growth</div>
                            </div>
                            <div>
                                <div className="text-secondary font-extrabold text-3xl">-18.2%</div>
                                <div className="text-muted text-[10px] uppercase font-bold tracking-widest mt-2">Stress Levels</div>
                            </div>
                            <div>
                                <div className="text-accent-foreground font-extrabold text-3xl">92/100</div>
                                <div className="text-muted text-[10px] uppercase font-bold tracking-widest mt-2">Sync Accuracy</div>
                            </div>
                        </div>
                    </Card>

                    <div className="mt-24 text-center">
                        <h3 className="text-primary text-2xl font-bold mb-8">Siap berinvestasi untuk diri sendiri?</h3>
                        <Button size="lg" className="rounded-2xl px-12 py-8 text-xl font-extrabold bg-primary text-white shadow-xl shadow-primary/20">
                            Masuk ke Dashboard
                        </Button>
                    </div>
                </Container>
            </section>
        </div>
    );
}

const chartData = [
    { name: "Mon", score: 65 },
    { name: "Tue", score: 72 },
    { name: "Wed", score: 68 },
    { name: "Thu", score: 85 },
    { name: "Fri", score: 78 },
    { name: "Sat", score: 90 },
    { name: "Sun", score: 88 },
];
