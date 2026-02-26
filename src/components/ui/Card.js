import { cn } from "@/lib/utils";

export function Card({ className, variant = "default", children, ...props }) {
    return (
        <div
            className={cn(
                "rounded-xl p-6 transition-all duration-200",
                variant === "default" && "bg-surface border border-border shadow-sm",
                variant === "glass" && "glass shadow-lg",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className, ...props }) {
    return <div className={cn("mb-4", className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
    return <h3 className={cn("text-xl font-bold text-primary m-0", className)} {...props} />;
}

export function CardContent({ className, ...props }) {
    return <div className={cn("text-muted", className)} {...props} />;
}
