import { useState } from "react";
import { useDownloads, useCreateDownload } from "@/hooks/use-downloads";
import { CyberButton } from "@/components/CyberButton";
import { CyberInput } from "@/components/CyberInput";
import { CyberCard } from "@/components/CyberCard";
import { ProgressBar } from "@/components/ProgressBar";
import { GlitchText } from "@/components/GlitchText";
import { Download, AlertCircle, FileVideo, Clock, CheckCircle2, XCircle, Search, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

export default function Home() {
  const [url, setUrl] = useState("");
  const { data: downloads, isLoading } = useDownloads();
  const { mutate: createDownload, isPending } = useCreateDownload();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    createDownload({ url }, {
      onSuccess: () => {
        setUrl("");
        toast({
          title: "PROTOCOL INITIATED",
          description: "Download sequence started successfully.",
          className: "bg-background border-primary text-primary font-mono",
        });
      },
      onError: (error) => {
        toast({
          title: "SYSTEM ERROR",
          description: error.message,
          variant: "destructive",
          className: "font-mono border-destructive bg-background text-destructive",
        });
      }
    });
  };

  return (
    <div className="min-h-screen pb-20 relative">
      <div className="scanline" />
      
      {/* Header Section */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-primary flex items-center justify-center bg-primary/10 clip-corner">
              <Download className="w-6 h-6 text-primary animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl tracking-tighter m-0 leading-none">
                <GlitchText text="CYBERLOAD" />
              </h1>
              <p className="text-[10px] text-muted-foreground font-mono tracking-[0.2em] uppercase">
                Secure Media Extraction Protocol v1.0
              </p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>SYSTEM ONLINE</span>
            </div>
            <div className="text-primary/30">|</div>
            <div>NET: ENCRYPTED</div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Input Section */}
        <section className="max-w-3xl mx-auto">
          <div className="glass-3d neon-glow-move p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-primary font-mono text-sm mb-2">
                <Terminal className="w-4 h-4" />
                <span>ENTER TARGET URL</span>
              </div>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <CyberInput
                    placeholder="https://example.com/video..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={isPending}
                    autoComplete="off"
                    className="bg-white/50 border-white/20"
                  />
                </div>
                <CyberButton 
                  type="submit" 
                  size="lg" 
                  className="btn-3d w-full sm:w-auto min-w-[140px] text-white font-black drop-shadow-md"
                  isLoading={isPending}
                  disabled={!url}
                >
                  {isPending ? "INITIATING..." : "EXTRACT"}
                </CyberButton>
              </form>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
                <span className="bg-primary/5 px-2 py-1 border border-primary/20 rounded-sm">
                  SUPPORTED: MP4, WEBM, MP3
                </span>
                <span className="hidden sm:inline">Encrypting request...</span>
              </div>
            </div>
          </div>
        </section>

        {/* Downloads List */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl flex items-center gap-3">
              <FileVideo className="w-5 h-5 text-primary" />
              ACTIVE SEQUENCES
            </h2>
            <div className="font-mono text-xs text-primary/70 bg-primary/5 px-3 py-1 border border-primary/20">
              COUNT: {downloads?.length || 0}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-card/50 animate-pulse border border-border/30 clip-corner" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {downloads?.map((download) => (
                  <motion.div
                    key={download.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <DownloadItem download={download} />
                  </motion.div>
                ))}
                
                {(!downloads || downloads.length === 0) && (
                  <div className="col-span-full py-20 text-center border border-dashed border-border/50 rounded-lg">
                    <p className="text-muted-foreground font-mono text-lg mb-2">NO ACTIVE SEQUENCES</p>
                    <p className="text-xs text-muted-foreground/50">Enter a URL above to begin extraction</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function DownloadItem({ download }: { download: any }) {
  const isCompleted = download.status === "completed";
  const isFailed = download.status === "failed";
  const isDownloading = download.status === "downloading" || download.status === "pending";

  return (
    <CyberCard className="h-full flex flex-col justify-between gap-4 group hover:bg-white/[0.02] transition-colors">
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-1 min-w-0">
          <h3 className="font-sans text-lg truncate text-foreground/90 group-hover:text-primary transition-colors">
            {download.title || download.url}
          </h3>
          <p className="text-xs font-mono text-muted-foreground truncate opacity-70">
            {download.url}
          </p>
        </div>
        <StatusBadge status={download.status} />
      </div>

      <div className="space-y-4">
        {isDownloading && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono uppercase text-muted-foreground">
              <span>Progress</span>
              <span>{download.progress}%</span>
            </div>
            <ProgressBar value={download.progress || 0} />
          </div>
        )}

        {isFailed && (
          <div className="bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive font-mono flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="break-all">{download.error || "Unknown error occurred"}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border/30">
          <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {download.createdAt ? formatDistanceToNow(new Date(download.createdAt), { addSuffix: true }) : ''}
          </div>
          
          {isCompleted && download.filePath && (
            <CyberButton 
              variant="secondary" 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => window.open(`/api/downloads/${download.id}/file`, '_blank')}
            >
              DOWNLOAD FILE
            </CyberButton>
          )}
        </div>
      </div>
    </CyberCard>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: "text-yellow-500 border-yellow-500/30 bg-yellow-500/10",
    downloading: "text-primary border-primary/30 bg-primary/10 animate-pulse",
    completed: "text-secondary border-secondary/30 bg-secondary/10",
    failed: "text-destructive border-destructive/30 bg-destructive/10",
  };

  const icons = {
    pending: <Clock className="w-3 h-3" />,
    downloading: <Download className="w-3 h-3" />,
    completed: <CheckCircle2 className="w-3 h-3" />,
    failed: <XCircle className="w-3 h-3" />,
  };

  const style = styles[status as keyof typeof styles] || styles.pending;
  const icon = icons[status as keyof typeof styles] || icons.pending;

  return (
    <div className={cn(
      "flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[10px] font-mono uppercase tracking-wider font-bold",
      style
    )}>
      {icon}
      {status}
    </div>
  );
}
