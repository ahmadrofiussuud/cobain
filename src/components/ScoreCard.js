"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

export function ScoreCard({
    title,
    value,
    trend,
    description,
    variant = "default",
    className
}) {
    const isPositive = trend > 0;
    const isStatic = trend === 0;

    return (
        <div className={cn(
            "rounded-2xl p-6 border transition-all duration-300",
            variant === "default" && "bg-surface border-border shadow-sm hover:shadow-md",
            variant === "glass" && "bg-white/10 backdrop-blur-md border-white/20 text-white",
            className
        )}>
            <div className="flex justify-between items-start mb-4">
                <span className={cn(
                    "text-sm font-semibold opacity-80",
                    variant === "glass" ? "text-white" : "text-muted"
                )}>{title}</span>
                {trend !== undefined && (
                    <div className={cn(
                        "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider",
                        isStatic ? "bg-muted/10 text-muted" : (isPositive ? "bg-secondary/10 text-secondary" : "bg-red-500/10 text-red-500")
                    )}>
                        {isStatic ? <Minus className="w-3 h-3" /> : (isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />)}
                        {Math.abs(trend)}%
                    </div>
                )}
            </div>
            <div className="text-3xl font-black mb-2">{value}</div>
            <p className={cn(
                "text-xs leading-relaxed",
                variant === "glass" ? "text-white/70" : "text-muted"
            )}>{description}</p>
        </div>
    );
}
