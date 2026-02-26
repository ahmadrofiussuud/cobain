import { cn } from "@/lib/utils";

export function Progress({ value = 0, className, ...props }) {
    return (
        <div
            className={cn(
                "relative h-2 w-full overflow-hidden rounded-full bg-primary/10",
                className
            )}
            {...props}
        >
            <div
                className="h-full w-full flex-1 bg-primary transition-all duration-700 ease-out"
                style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
            />
        </div>
    );
}
