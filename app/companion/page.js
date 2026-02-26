"use client";

import { useState, useEffect, useRef } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Container from "@/components/Container";
import {
    Send,
    Bot,
    User,
    Sparkles,
    AlertCircle,
    ArrowLeft,
    MessageSquare,
    Zap,
    Moon,
    Brain,
    Headset
} from "lucide-react";
import Link from "next/link";

const QUICK_PROMPTS = [
    { text: "Aku cemas", icon: Sparkles, mood: 2 },
    { text: "Sulit tidur", icon: Moon, mood: 2 },
    { text: "Overthinking", icon: Brain, mood: 3 },
    { text: "Capek sosial", icon: Headset, mood: 2 },
];

const MOCK_RESPONSES = {
    "Aku cemas": {
        validation: "Aku mengerti, perasaan cemas bisa terasa sangat menyesakkan dan melelahkan bagi tubuhmu.",
        question: "Apakah ada kejadian spesifik hari ini yang memicu perasaan ini, atau ia datang begitu saja?",
        nudge: {
            title: "Latihan Pernapasan Kotak",
            href: "/interventions",
            type: "Stress Recovery"
        }
    },
    "Sulit tidur": {
        validation: "Sangat wajar merasa frustrasi saat tubuh lelah tapi pikiran tetap terjaga.",
        question: "Bagaimana rutinitasmu dalam 2 jam terakhir sebelum berbaring tadi?",
        nudge: {
            title: "Dopamine Cooldown",
            href: "/interventions",
            type: "Digital Wellness"
        }
    },
    "Overthinking": {
        validation: "Pikiran yang terus berputar seringkali terasa seperti labirin yang tidak ada ujungnya.",
        question: "Jika pikiranmu adalah sebuah film, judul apa yang paling tepat untuk apa yang sedang kamu pikirkan sekarang?",
        nudge: {
            title: "Detoks Digital Sejenak",
            href: "/interventions",
            type: "Mental Clarity"
        }
    },
    "Capek sosial": {
        validation: "Energi sosial itu terbatas, dan tidak apa-apa jika bateraimu sedang kosong sekarang.",
        question: "Apa satu hal kecil yang biasanya membuatmu merasa 'pulang' ke diri sendiri?",
        nudge: {
            title: "Social Recovery Routine",
            href: "/interventions",
            type: "Social Energy"
        }
    },
    "default": {
        validation: "Terima kasih sudah berbagi. Aku ada di sini untuk mendengarkanmu.",
        question: "Apa yang bisa kita lakukan bersama dalam 5 menit ke depan untuk membuatmu merasa sedikit lebih ringan?",
        nudge: {
            title: "Lihat Library Intervensi",
            href: "/interventions",
            type: "General Wellness"
        }
    }
};

export default function CompanionPage() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Halo, aku Cobain Companion. Ada yang ingin kamu ceritakan atau rasakan saat ini?",
            type: "text"
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [userStats] = useLocalStorage("user_stats", null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    // Read context from stats if available
    useEffect(() => {
        if (userStats && messages.length === 1) {
            const lowStats = [];
            if (userStats.circadian < 70) lowStats.push("tidurmu sedang kurang optimal");
            if (userStats.dopamine < 60) lowStats.push("paparan stimulasi digitalmu cukup tinggi");
            if (userStats.stress > 60) lowStats.push("beban mentalmu terlihat meningkat");

            if (lowStats.length > 0) {
                setTimeout(() => {
                    setIsTyping(true);
                    setTimeout(() => {
                        setIsTyping(false);
                        setMessages(prev => [...prev, {
                            role: "assistant",
                            content: `Aku perhatikan dari data check-in terakhir, sepertinya ${lowStats.join(' dan ')}. Apa ini yang sedang mengganggumu?`,
                            type: "text"
                        }]);
                    }, 1500);
                }, 1000);
            }
        }
    }, []);

    const handleSend = (text) => {
        const userText = text || input;
        if (!userText.trim()) return;

        const newMessages = [...messages, { role: "user", content: userText, type: "text" }];
        setMessages(newMessages);
        setInput("");
        setIsTyping(true);

        // Mock AI Response Logic
        setTimeout(() => {
            setIsTyping(false);
            const responseTemplate = MOCK_RESPONSES[userText] || MOCK_RESPONSES["default"];

            setMessages(prev => [...prev, {
                role: "assistant",
                content: responseTemplate.validation,
                question: responseTemplate.question,
                nudge: responseTemplate.nudge,
                type: "structured"
            }]);
        }, 2000);
    };

    return (
        <div className="flex flex-col h-[calc(100dvh-100px)] lg:h-[calc(100vh-140px)] max-w-4xl mx-auto px-4 lg:px-0 py-8">
            <header className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <Link href="/journey">
                        <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0 border">
                            <ArrowLeft className="w-4 h-4" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-lg md:text-xl lg:text-2xl m-0 text-primary flex items-center gap-2">
                            Cobain Companion
                            <Badge variant="secondary" className="text-[10px] py-0 px-2 h-5 bg-primary/10 text-primary border-none">BETA</Badge>
                        </h2>
                        <p className="text-[10px] md:text-xs text-muted m-0">AI Copilot untuk dukungan emosional harian.</p>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-[10px] font-bold text-accent-foreground uppercase tracking-widest">Chat Aktif</span>
                </div>
            </header>

            <Card className="flex-1 flex flex-col p-0 overflow-hidden border-border/60 bg-surface/50 shadow-xl rounded-[32px]">
                {/* Messages Pool */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
                >
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            className={cn(
                                "flex gap-4 max-w-[85%]",
                                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                        >
                            <div className={cn(
                                "w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
                                msg.role === "assistant" ? "bg-primary text-white" : "bg-bg border border-border"
                            )}>
                                {msg.role === "assistant" ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5 text-muted" />}
                            </div>

                            <div className="space-y-3">
                                <div className={cn(
                                    "p-4 rounded-2xl text-sm leading-relaxed",
                                    msg.role === "user"
                                        ? "bg-primary text-white rounded-tr-none"
                                        : "bg-white border shadow-sm rounded-tl-none text-text"
                                )}>
                                    {msg.content}
                                </div>

                                {msg.type === "structured" && (
                                    <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-500">
                                        <div className="bg-bg/50 border border-dashed border-primary/20 p-4 rounded-2xl italic text-sm text-primary font-medium">
                                            "{msg.question}"
                                        </div>
                                        <div className="bg-surface border border-border p-4 rounded-2xl flex items-center justify-between gap-4 group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent-foreground">
                                                    <Zap className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] uppercase font-bold text-muted tracking-widest m-0">{msg.nudge.type}</p>
                                                    <p className="text-sm font-bold text-primary m-0">{msg.nudge.title}</p>
                                                </div>
                                            </div>
                                            <Link href={msg.nudge.href}>
                                                <Button size="sm" variant="ghost" className="rounded-lg h-9 w-9 p-0 hover:bg-primary hover:text-white border">
                                                    <ArrowLeft className="w-4 h-4 rotate-180" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-4 mr-auto max-w-[80%] animate-pulse">
                            <div className="w-9 h-9 rounded-2xl bg-primary/20 flex items-center justify-center">
                                <Bot className="w-5 h-5 text-primary/40" />
                            </div>
                            <div className="bg-white border p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <div className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Quick Prompts */}
                <div className="px-6 py-4 border-t bg-bg/30">
                    <div className="flex flex-wrap gap-2">
                        {QUICK_PROMPTS.map((prompt, i) => (
                            <button
                                key={i}
                                onClick={() => handleSend(prompt.text)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-full text-xs font-semibold hover:border-primary hover:text-primary transition-all shadow-sm active:scale-95"
                            >
                                <prompt.icon className="w-3.5 h-3.5 text-muted group-hover:text-primary" />
                                {prompt.text}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-6 bg-white border-t relative">
                    <div className="flex gap-3 items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            placeholder="Tulis apa yang kamu rasakan..."
                            className="flex-1 bg-bg border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                        />
                        <Button
                            onClick={() => handleSend()}
                            disabled={!input.trim()}
                            className="w-14 h-14 rounded-2xl shrink-0 bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
                        >
                            <Send className="w-5 h-5" />
                        </Button>
                    </div>
                    <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-muted font-medium opacity-60">
                        <AlertCircle className="w-3 h-3" />
                        Bukan pengganti tenaga profesional. Cobain AI memberikan dukungan kebiasaan, bukan saran klinis.
                    </div>
                </div>
            </Card>
        </div>
    );
}

// Minimal helper included as we can't easily import from layout or globals without complicating this demo logic
function cn(...inputs) {
    return inputs.filter(Boolean).join(" ");
}
