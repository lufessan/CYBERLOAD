import { Link } from "wouter";
import { CyberButton } from "@/components/CyberButton";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 65, .3) 25%, rgba(0, 255, 65, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 65, .3) 75%, rgba(0, 255, 65, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 65, .3) 25%, rgba(0, 255, 65, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 65, .3) 75%, rgba(0, 255, 65, .3) 76%, transparent 77%, transparent)',
             backgroundSize: '50px 50px'
           }} 
      />
      
      <div className="relative z-10 max-w-md w-full text-center space-y-8">
        <div className="flex justify-center mb-6">
          <AlertCircle className="w-24 h-24 text-destructive animate-pulse opacity-80" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-6xl font-display font-bold text-destructive tracking-widest glitch-effect">
            404
          </h1>
          <p className="text-xl font-mono text-destructive/80 uppercase tracking-[0.2em]">
            Sector Not Found
          </p>
        </div>

        <p className="text-muted-foreground font-body">
          The requested data packet could not be located in this neural sector. 
          Return to base for recalibration.
        </p>

        <div className="pt-8">
          <Link href="/">
            <CyberButton variant="destructive" size="lg" className="w-full">
              RETURN TO DASHBOARD
            </CyberButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
