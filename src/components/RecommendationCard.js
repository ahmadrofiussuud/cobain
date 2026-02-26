"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Clock, Play, Info } from "lucide-react";

export function RecommendationCard({ recommendation }) {
    return (
        <div className="bg-surface border border-border rounded-2xl p-5 hover:border-primary/30 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <Badge variant="secondary" className="bg-secondary/10 text-secondary">{recommendation.type}</Badge>
                <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
                    <Clock className="w-3 h-3" />
                    {recommendation.duration}
                </div>
            </div>
            <h3 className="text-lg font-bold text-primary mb-2 m-0">{recommendation.title}</h3>
            <p className="text-sm text-muted mb-6 leading-relaxed m-0">{recommendation.desc}</p>

            <div className="flex gap-2">
                <Button size="sm" className="flex-1 gap-2 rounded-xl">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Mulai
                </Button>
                <Button size="sm" variant="ghost" className="w-10 px-0 rounded-xl border">
                    <Info className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
