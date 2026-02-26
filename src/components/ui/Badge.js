import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", ...props }) {
    const variants = {
        default: "bg-primary/10 text-primary border-primary/20",
        secondary: "bg-secondary/10 text-secondary border-secondary/20",
        accent: "bg-accent/20 text-accent-foreground border-accent/30",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors",
                variants[variant],
                className
            )}
            {...props}
        />
    );
}
