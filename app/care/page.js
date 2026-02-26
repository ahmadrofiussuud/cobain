"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MessageSquare, Users, ShieldCheck, Calendar, ArrowRight, Bot, Star } from "lucide-react";

import Container from "@/components/Container";

export default function CareHubPage() {
    return (
        <Container className="py-8">
            <div className="space-y-12">
                <header className="max-w-2xl">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary m-0">Hybrid Care Hub</h1>
                    <p className="text-sm text-muted mt-2">
                        Dukungan berlapis mulai dari asisten AI hingga koneksi profesional berlisensi.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Layer 1: AI Companion */}
                    <Card className="p-8 border-primary/20 bg-primary/5 group hover:bg-primary/10 transition-colors">
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                                <Bot className="w-8 h-8" />
                            </div>
                            <Badge className="bg-white border-primary/10 text-primary">Hadir 24/7</Badge>
                        </div>
                        <h3 className="m-0 text-primary mb-4">Cobain AI Companion</h3>
                        <p className="text-sm text-muted leading-relaxed mb-8">
                            Copilot berbasis CBT dan Mindfulness untuk membantu navigasi krisis emosional ringan secara instan.
                        </p>
                        <Button className="w-full h-14 font-bold rounded-2xl gap-2">
                            Mulai Percakapan
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </Card>

                    {/* Layer 2: Peer Support */}
                    <Card className="p-8 group hover:border-secondary/50 transition-colors">
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-lg shadow-secondary/20">
                                <Users className="w-8 h-8" />
                            </div>
                            <Badge variant="secondary" className="bg-secondary/10">Community</Badge>
                        </div>
                        <h3 className="m-0 text-primary mb-4">Peer Support Circles</h3>
                        <p className="text-sm text-muted leading-relaxed mb-8">
                            Berbagi pengalaman dalam ruang aman yang moderasi oleh fasilitator terlatih di komunitas tertutup.
                        </p>
                        <Button variant="outline" className="w-full h-14 font-bold rounded-2xl border-secondary text-secondary hover:bg-secondary/5">
                            Cari Komunitas
                        </Button>
                    </Card>

                    {/* Layer 3: Professional */}
                    <Card className="p-8 group hover:border-accent/50 transition-colors">
                        <div className="flex justify-between items-start mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground shadow-lg shadow-accent/20">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <Badge variant="outline" className="border-accent text-accent-foreground">Licensed</Badge>
                        </div>
                        <h3 className="m-0 text-primary mb-4">Verified Professional</h3>
                        <p className="text-sm text-muted leading-relaxed mb-8">
                            Konsultasi mendalam dengan psikolog klinis berlisensi untuk penanganan masalah yang lebih kompleks.
                        </p>
                        <Button variant="outline" className="w-full h-14 font-bold rounded-2xl border-accent text-accent-foreground hover:bg-accent/5">
                            Booking Sesi
                        </Button>
                    </Card>
                </div>

                <section className="bg-bg border border-border rounded-[40px] p-10 lg:p-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-primary mb-6">Booking Psikolog (Demo)</h2>
                            <p className="text-muted leading-relaxed mb-10">
                                Pilih jadwal yang tersedia untuk sesi tele-konsultasi. Semua data konsultasi bersifat rahasia dan terlindungi.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { name: "Siska Wardani, M.Psi", role: "Psikolog Klinis", price: "Rp 150.000", rating: "4.9" },
                                    { name: "Deni Ardiansyah, M.Psi", role: "Konselor Adiksi", price: "Rp 120.000", rating: "4.8" }
                                ].map((pro, i) => (
                                    <div key={i} className="bg-white p-4 rounded-3xl border border-border flex items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-16 h-16 rounded-2xl bg-secondary/10 shrink-0" />
                                        <div className="flex-1">
                                            <h5 className="font-bold m-0">{pro.name}</h5>
                                            <p className="text-[10px] uppercase font-bold text-muted tracking-widest">{pro.role}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <div className="flex items-center gap-1 text-accent-foreground bg-accent/20 px-2 py-0.5 rounded-lg text-xs font-bold">
                                                <Star className="w-3 h-3 fill-current" />
                                                {pro.rating}
                                            </div>
                                            <span className="text-xs font-bold text-primary">{pro.price}</span>
                                        </div>
                                        <Button size="sm" variant="ghost" className="p-2"><Calendar className="w-4 h-4" /></Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-primary rounded-[32px] p-10 text-white space-y-8 relative z-10">
                                <h4 className="text-white text-2xl font-black m-0 leading-tight">Privasi Anda Adalah <br />Prioritas Utama Kami.</h4>
                                <ul className="space-y-4 text-sm opacity-90 list-none p-0">
                                    <li className="flex gap-4">
                                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">✓</div>
                                        Enkripsi End-to-End Chat & Video
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">✓</div>
                                        Sistem Anonimitas untuk Peer Groups
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">✓</div>
                                        Bebas Penyimpanan Riwayat Media
                                    </li>
                                </ul>
                                <div className="pt-6 border-t border-white/10">
                                    <p className="text-[10px] opacity-60 m-0 uppercase font-bold tracking-widest">Cobain Security Standards</p>
                                </div>
                            </div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px] -z-10" />
                        </div>
                    </div>
                </section>
            </div>
        </Container>
    );
}
