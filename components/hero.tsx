import Link from "next/link";
import { GL } from "./gl";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";

export function Hero() {
  const [hovering, setHovering] = useState(false);
  const [copied, setCopied] = useState(false);
  const [simState, setSimState] = useState<"scanning" | "collision">(
    "scanning",
  );

  useEffect(() => {
    // Loop collision simulation every 8 seconds
    const interval = setInterval(() => {
      setSimState((prev) => (prev === "scanning" ? "collision" : "scanning"));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText(
        "git clone https://github.com/iamdk353/radrs.git",
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center py-12 md:py-20">
      <GL hovering={hovering} />

      <div className="text-center relative mt-16 max-w-4xl px-4">
        {/* Urgent Warning Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs uppercase tracking-wider mb-6 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          Active AI Monitoring Pipeline
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-sentient leading-none">
          Every Second Counts.
          <br />
          <i className="font-light ">Let AI Handle the Dispatch.</i>
        </h1>

        <p className="font-mono text-sm sm:text-base text-foreground/80 mt-6 max-w-[640px] mx-auto leading-relaxed">
          RADRS uses real-time computer vision to detect traffic collisions on
          CCTV networks and notify local emergency services in under 3 seconds.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Action Command Box */}
          <div className="w-full sm:w-[360px] rounded-xl border border-border/40 bg-background/80 backdrop-blur-md px-3 py-2 text-left shadow-lg">
            <button
              type="button"
              onClick={handleCopyInstallCommand}
              className="cursor-copy w-full overflow-x-auto rounded-lg border border-border/40 bg-foreground/5 px-3 py-2 text-left font-mono text-xs text-foreground/80 transition-colors hover:bg-foreground/10 flex items-center justify-between"
              aria-label="Copy git command"
            >
              <code>{copied ? "Copied!" : "git clone radrs.git"}</code>
              <span className="text-[10px] text-primary/70 font-sans uppercase font-bold tracking-widest pl-2">
                {copied ? "Done" : "Copy"}
              </span>
            </button>
          </div>

          <div className="flex gap-3">
            <Link href="#pricing">
              <Button
                className="h-10 text-xs px-4"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                [Deploy Core]
              </Button>
            </Link>
            <Link href="#solution">
              <Button
                variant="outline"
                className="h-10 text-xs px-4 border-border/60 hover:bg-foreground/5 text-foreground/80 hover:text-foreground"
              >
                [Demo Feed]
              </Button>
            </Link>
          </div>
        </div>

        {/* Live CCTV Scanner Simulation Viewport */}
        <div className="relative mt-12 mx-auto w-full max-w-[620px] aspect-video rounded-xl border border-border/50 bg-black/70 overflow-hidden shadow-2xl">
          {/* CCTV Info Overlay */}
          <div className="absolute inset-x-0 top-0 p-3 flex justify-between items-start font-mono text-[10px] text-foreground/60 z-25 bg-gradient-to-b from-black/80 to-transparent">
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${simState === "collision" ? "bg-red-500 animate-ping" : "bg-red-500 animate-pulse"}`}
              />
              <span className="text-foreground/90 font-bold uppercase">
                LIVE FEED 08 // ROAD_SECTOR_B
              </span>
            </div>
            <div className="text-right">
              <p>YOLOv8n ACTIVE | 30 FPS</p>
              <p>2026-07-25 10:29:46</p>
            </div>
          </div>

          {/* CCTV Grid scanline */}
          <div className="absolute inset-x-0 h-0.5 bg-primary/40 shadow-[0_0_8px_var(--primary)] z-20 animate-scanner" />

          {/* Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />

          {/* Visual Simulation of Cars */}
          <div className="absolute inset-0 flex items-center justify-center p-8">
            {simState === "scanning" ? (
              <div className="w-full h-full relative">
                {/* Vehicle 1 */}
                <div className="absolute top-[40%] left-[15%] w-16 h-8 border border-emerald-400 bg-emerald-400/10 rounded font-mono text-[9px] text-emerald-400 p-1 transition-all duration-1000 ease-in-out">
                  <span className="block font-bold">car: 94%</span>
                  <span className="block">dx: 124px</span>
                  <div className="absolute inset-0 border border-emerald-400 opacity-50 animate-pulse" />
                </div>

                {/* Vehicle 2 */}
                <div className="absolute top-[45%] right-[20%] w-16 h-8 border border-emerald-400 bg-emerald-400/10 rounded font-mono text-[9px] text-emerald-400 p-1 transition-all duration-1000 ease-in-out">
                  <span className="block font-bold">car: 89%</span>
                  <span className="block">dx: 242px</span>
                  <div className="absolute inset-0 border border-emerald-400 opacity-50 animate-pulse" />
                </div>
              </div>
            ) : (
              <div className="w-full h-full relative">
                {/* Collision Event Visual */}
                <div className="absolute top-[42%] left-[45%] w-24 h-12 border border-red-500 bg-red-500/20 rounded font-mono text-[9px] text-red-500 p-1 flex flex-col justify-between transition-all duration-300">
                  <div>
                    <span className="block font-bold uppercase tracking-wider">
                      COLLISION DETECTED
                    </span>
                    <span className="block">DIST: 12px &lt; threshold</span>
                  </div>
                  <div className="absolute inset-0 border-2 border-red-500 animate-pulse-ring" />
                </div>

                {/* Impact point flash effect */}
                <div className="absolute top-[44%] left-[52%] w-6 h-6 rounded-full bg-white opacity-80 filter blur-sm scale-150 animate-ping" />

                {/* Overlay Crash Warning Header */}
                <div className="absolute inset-x-0 bottom-4 text-center z-25">
                  <div className="inline-block bg-red-600/90 text-white font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded shadow-lg border border-red-400 animate-pulse">
                    CRITICAL WARNING: EXPRESS ALERT DISPATCHED
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Scan overlay vignetting */}
          <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-black/60" />
        </div>
      </div>
    </div>
  );
}
