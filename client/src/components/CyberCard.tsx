import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CyberCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  active?: boolean;
}

export function CyberCard({ children, className, active = false, ...props }: CyberCardProps) {
  return (
    <div className="relative group p-[1px]">
      {/* Animated Border Gradient */}
      <div 
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500",
          active && "opacity-100 animate-pulse",
          "group-hover:opacity-100"
        )} 
      />
      
      {/* Card Content */}
      <div 
        className={cn(
          "relative h-full bg-card border border-border p-6",
          "before:absolute before:top-0 before:left-0 before:w-2 before:h-2 before:border-l before:border-t before:border-primary",
          "after:absolute after:bottom-0 after:right-0 after:w-2 after:h-2 after:border-r after:border-b after:border-primary",
          "clip-corner",
          className
        )}
        {...props}
      >
        {children}
        
        {/* Decorative corner lines */}
        <div className="absolute top-0 right-0 w-8 h-[1px] bg-border" />
        <div className="absolute top-0 right-0 w-[1px] h-8 bg-border" />
        <div className="absolute bottom-0 left-0 w-8 h-[1px] bg-border" />
        <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-border" />
      </div>
    </div>
  );
}
