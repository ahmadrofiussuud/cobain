"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { X, Moon, Sun, Monitor, Heart, Quote } from "lucide-react";

export default function CheckInModal({ isOpen, onClose, onSave }) {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({
        mood: 3, // 1-5
        energy: 3,
        sleep: 7,
        screenTime: 2
    });

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(data);
        onClose();
        setStep(1);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm" onClick={onClose} />
            <Card className="relative w-full max-w-lg shadow-2xl p-0 overflow-hidden rounded-[24px]">
                <div className="p-6 border-b flex justify-between items-center bg-bg/50">
                    <div>
                        <h3 className="m-0 text-primary">Check-in Harian</h3>
                        <p className="text-[10px] text-muted m-0 uppercase font-bold tracking-widest mt-1">Langkah {step} dari 3</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-8">
                    {step === 1 && (
                        <div className="space-y-8">
                            <div className="text-center">
                                <Quote className="w-8 h-8 text-primary/10 mx-auto mb-2" />
                                <h4 className="text-xl font-bold">Bagaimana perasaanmu saat ini?</h4>
                            </div>
                            <div className="flex justify-between gap-2">
                                {[1, 2, 3, 4, 5].map((level) => (
                                    <button
                                        key={level}
                                        onClick={() => setData({ ...data, mood: level })}
                                        className={`flex-1 aspect-square rounded-2xl flex items-center justify-center text-2xl transition-all duration-200 ${data.mood === level ? "bg-primary text-white scale-110 shadow-lg" : "bg-primary/5 hover:bg-primary/10 text-primary"
                                            }`}
                                    >
                                        {["😞", "😕", "😐", "🙂", "😊"][level - 1]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                                        <Moon className="w-4 h-4 text-secondary" />
                                    </div>
                                    <span className="font-bold">Durasi Tidur Semalam</span>
                                </div>
                                <input
                                    type="range" min="1" max="12" step="0.5"
                                    value={data.sleep}
                                    onChange={(e) => setData({ ...data, sleep: parseFloat(e.target.value) })}
                                    className="w-full accent-primary"
                                />
                                <div className="text-center font-black text-2xl text-primary">{data.sleep} Jam</div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                                        <Monitor className="w-4 h-4 text-accent-foreground" />
                                    </div>
                                    <span className="font-bold">Screen Time (Malam)</span>
                                </div>
                                <input
                                    type="range" min="0" max="6" step="0.5"
                                    value={data.screenTime}
                                    onChange={(e) => setData({ ...data, screenTime: parseFloat(e.target.value) })}
                                    className="w-full accent-primary"
                                />
                                <div className="text-center font-black text-2xl text-primary">{data.screenTime} Jam</div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8">
                            <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl text-center">
                                <h4 className="text-lg font-bold text-primary mb-2">Siap untuk insight non-diagnostik?</h4>
                                <p className="text-xs text-muted leading-relaxed">
                                    Data ini digunakan hanya untuk memberikan ringkasan kebiasaan harian Anda.
                                    Cobain bukan alat diagnosis medis.
                                </p>
                            </div>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between py-2 border-b border-dashed">
                                    <span className="text-muted">Mood</span>
                                    <span className="font-bold">{["Rendah", "Cukup", "Netral", "Baik", "Sangat Baik"][data.mood - 1]}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b border-dashed">
                                    <span className="text-muted">Sleep</span>
                                    <span className="font-bold">{data.sleep} Jam</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 bg-bg/50 border-t flex gap-4">
                    {step > 1 && (
                        <Button variant="outline" className="flex-1 py-4 font-bold" onClick={() => setStep(step - 1)}>
                            Kembali
                        </Button>
                    )}
                    <Button
                        className="flex-[2] py-4 font-bold bg-primary text-white"
                        onClick={() => step < 3 ? setStep(step + 1) : handleSave()}
                    >
                        {step < 3 ? "Lanjut" : "Simpan Check-in"}
                    </Button>
                </div>
            </Card>
        </div>
    );
}
