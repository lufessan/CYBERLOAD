import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export const CyberInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div className="relative group w-full">
        <div className="absolute inset-0 bg-primary/20 blur-md opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <input
          ref={ref}
          className={cn(
            "flex h-12 w-full bg-background border border-border px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/50",
            "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50",
            "font-mono transition-all duration-300",
            className
          )}
          {...props}
        />
        {/* Corner markers */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-50" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-50" />
      </div>
    );
  }
);

CyberInput.displayName = "CyberInput";
