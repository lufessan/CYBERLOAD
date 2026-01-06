import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface CyberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const CyberButton = forwardRef<HTMLButtonElement, CyberButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-primary/10 border-primary text-primary hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(0,255,65,0.4)]",
      secondary: "bg-secondary/10 border-secondary text-secondary hover:bg-secondary hover:text-black hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]",
      destructive: "bg-destructive/10 border-destructive text-destructive hover:bg-destructive hover:text-white hover:shadow-[0_0_20px_rgba(255,0,0,0.4)]",
      ghost: "border-transparent text-muted-foreground hover:text-primary hover:bg-primary/5",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "relative inline-flex items-center justify-center font-mono uppercase tracking-widest font-bold transition-all duration-300 border",
          "disabled:opacity-50 disabled:pointer-events-none",
          "clip-corner", // Using our custom clip-path utility
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
        
        {/* Tech decorative bits */}
        {!disabled && variant !== 'ghost' && (
          <>
            <span className="absolute bottom-0 right-0 w-2 h-2 bg-current opacity-50" />
            <span className="absolute top-0 left-0 w-2 h-2 bg-current opacity-50" />
          </>
        )}
      </button>
    );
  }
);

CyberButton.displayName = "CyberButton";
