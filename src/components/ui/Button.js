import { cn } from "@/lib/utils";

export function Button({
    className,
    variant = "primary",
    size = "md",
    ...props
}) {
    const variants = {
        primary: "bg-primary text-white hover:opacity-90 active:scale-95",
        secondary: "bg-secondary text-white hover:opacity-90 active:scale-95",
        ghost: "bg-transparent hover:bg-black/5 text-primary",
        outline: "border-2 border-primary text-primary hover:bg-primary/5",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
}
