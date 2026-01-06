import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  variant?: "default" | "success" | "danger";
}

export function ProgressBar({ value, max = 100, className, variant = "default" }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    default: "bg-primary shadow-[0_0_10px_rgba(0,255,65,0.5)]",
    success: "bg-secondary shadow-[0_0_10px_rgba(0,255,255,0.5)]",
    danger: "bg-destructive shadow-[0_0_10px_rgba(255,0,0,0.5)]",
  };

  return (
    <div className={cn("h-4 w-full bg-muted/30 border border-border relative overflow-hidden", className)}>
      {/* Background Grid Lines */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(90deg, transparent 95%, #000 95%)', backgroundSize: '10px 100%' }} />
      
      {/* Fill */}
      <div
        className={cn("h-full transition-all duration-500 ease-out relative", colors[variant])}
        style={{ width: `${percentage}%` }}
      >
        {/* Animated striped overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.3)_25%,rgba(0,0,0,0.3)_50%,transparent_50%,transparent_75%,rgba(0,0,0,0.3)_75%,rgba(0,0,0,0.3))] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]" />
      </div>
      
      {/* Text Percentage */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-mono font-bold text-white drop-shadow-md">
          {percentage.toFixed(0)}%
        </span>
      </div>
    </div>
  );
}
