import { useState, useEffect } from "react";

export function SolutionSection() {
  const [crashSim, setCrashSim] = useState<"scanning" | "impact" | "notified">("scanning");

  useEffect(() => {
    // Loop the 3-stage accident simulation:
    // Scanning (4s) -> Impact/Collision (2.5s) -> Notified SMTP alert (4s)
    const interval = setInterval(() => {
      setCrashSim((prev) => {
        if (prev === "scanning") return "impact";
        if (prev === "impact") return "notified";
        return "scanning";
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="solution"
      className="py-24 md:py-32 px-4 bg-background border-b border-border/40"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Marker */}
        <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3 text-center md:text-left">
          02 // THE RADRS SOLUTION
        </p>

        <h2 className="text-4xl md:text-5xl font-sentient mb-6 text-balance text-center md:text-left leading-tight">
          Instant Edge Detection. <br />
          <i className="font-light text-primary">Automated Crisis Routing.</i>
        </h2>

        <p className="text-base md:text-lg text-foreground/70 max-w-3xl mb-12 text-shadow-sm leading-relaxed text-center md:text-left">
          RADRS mounts lightweight computer vision models directly onto standard IP cameras, calculating physics parameters at the edge to trigger immediate alerts.
        </p>

        {/* 3-Camera Grid Simulation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Feed 1 - Basavangudi */}
          <div className="relative aspect-video rounded-xl border border-border/40 bg-black/60 overflow-hidden group shadow-md">
            <div className="absolute top-2 left-2 z-10 font-mono text-[9px] text-foreground/60 flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              CAM_01 // BASAVANGUDI_VILLAGE
            </div>
            <div className="absolute top-2 right-2 z-10 font-mono text-[9px] text-foreground/50">
              YOLOv8 ACTIVE
            </div>
            {/* Grid Line scan */}
            <div className="absolute inset-x-0 h-0.5 bg-emerald-500/20 z-10 animate-scanner" />
            {/* Cars simulation */}
            <div className="absolute inset-0 flex items-center justify-around p-4 opacity-75">
              <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                car: 96%
              </div>
              <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                car: 91%
              </div>
            </div>
            <div className="absolute bottom-2 left-2 z-10 font-mono text-[9px] text-emerald-400 uppercase tracking-widest bg-emerald-950/40 px-2 py-0.5 rounded">
              STATUS: NOMINAL
            </div>
          </div>

          {/* Feed 2 - JP Nagar (CRASH SIMULATOR) */}
          <div className={`relative aspect-video rounded-xl border transition-all duration-300 bg-black/60 overflow-hidden shadow-lg ${crashSim !== "scanning" ? "border-red-500 shadow-red-500/10" : "border-border/40"}`}>
            <div className="absolute top-2 left-2 z-10 font-mono text-[9px] text-foreground/60 flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded">
              <span className={`w-1.5 h-1.5 rounded-full ${crashSim !== "scanning" ? "bg-red-500 animate-ping" : "bg-emerald-500 animate-pulse"}`} />
              CAM_02 // JP_NAGAR_JNC
            </div>
            <div className="absolute top-2 right-2 z-10 font-mono text-[9px] text-foreground/50">
              YOLOv8 ACTIVE
            </div>
            
            {/* Scanning line */}
            <div className={`absolute inset-x-0 h-0.5 z-10 ${crashSim !== "scanning" ? "bg-red-500/40" : "bg-emerald-500/20"} animate-scanner`} />

            {/* Simulated Vehicles */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              {crashSim === "scanning" && (
                <div className="w-full h-full relative flex items-center justify-around">
                  <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                    car: 93%
                  </div>
                  <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                    car: 87%
                  </div>
                </div>
              )}

              {crashSim === "impact" && (
                <div className="w-full h-full relative flex items-center justify-center">
                  <div className="absolute w-20 h-10 border-2 border-red-500 bg-red-500/10 rounded font-mono text-[8px] text-red-500 p-0.5 flex flex-col justify-center items-center text-center animate-pulse-ring">
                    <span className="font-bold">COLLISION [98%]</span>
                    <span>DIST: 0.1m</span>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-white opacity-85 animate-ping" />
                </div>
              )}

              {crashSim === "notified" && (
                <div className="w-full h-full relative flex items-center justify-center bg-red-950/20">
                  <div className="w-20 h-10 border-2 border-red-500 bg-red-500/20 rounded font-mono text-[8px] text-red-500 p-0.5 flex flex-col justify-center items-center text-center">
                    <span className="font-bold uppercase animate-pulse">ALERT DISPATCH</span>
                    <span>BASE64 CAPTURED</span>
                  </div>
                </div>
              )}
            </div>

            <div className={`absolute bottom-2 left-2 z-10 font-mono text-[9px] px-2 py-0.5 rounded uppercase tracking-widest ${crashSim !== "scanning" ? "text-red-400 bg-red-950/50 border border-red-500/20 animate-pulse" : "text-emerald-400 bg-emerald-950/40"}`}>
              {crashSim === "scanning" ? "STATUS: NOMINAL" : "STATUS: ACCIDENT DETECTED"}
            </div>
          </div>

          {/* Feed 3 - Koramangala */}
          <div className="relative aspect-video rounded-xl border border-border/40 bg-black/60 overflow-hidden group shadow-md">
            <div className="absolute top-2 left-2 z-10 font-mono text-[9px] text-foreground/60 flex items-center gap-1.5 bg-black/40 px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              CAM_03 // KORAMANGALA_RD
            </div>
            <div className="absolute top-2 right-2 z-10 font-mono text-[9px] text-foreground/50">
              YOLOv8 ACTIVE
            </div>
            {/* Grid Line scan */}
            <div className="absolute inset-x-0 h-0.5 bg-emerald-500/20 z-10 animate-scanner" />
            {/* Cars simulation */}
            <div className="absolute inset-0 flex items-center justify-around p-4 opacity-75">
              <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                car: 92%
              </div>
              <div className="w-12 h-6 border border-emerald-400 bg-emerald-400/5 rounded font-mono text-[8px] text-emerald-400 p-0.5">
                car: 95%
              </div>
            </div>
            <div className="absolute bottom-2 left-2 z-10 font-mono text-[9px] text-emerald-400 uppercase tracking-widest bg-emerald-950/40 px-2 py-0.5 rounded">
              STATUS: NOMINAL
            </div>
          </div>
        </div>

        {/* Sliding SMTP/Nodemailer Dispatch card indicator */}
        <div className="relative min-h-[80px] overflow-hidden">
          {crashSim === "notified" && (
            <div className="w-full max-w-xl mx-auto bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-bottom duration-500">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-mono font-bold animate-pulse">
                  SMTP
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold text-foreground">AUTOMATED SMTP PUSH DISPATCHED</h4>
                  <p className="font-mono text-[10px] text-foreground/60">To: basavangudi_station@emergency.gov.in (Base64 JPEG Attachment)</p>
                </div>
              </div>
              <div className="bg-primary/20 text-primary border border-primary/40 font-mono text-[9px] uppercase px-2.5 py-1 rounded font-bold">
                Sent (0.8s)
              </div>
            </div>
          )}
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 border-t border-border/40 pt-12">
          <div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-2">Edge YOLOv8 Tracking</h3>
            <p className="text-xs text-foreground/60 leading-relaxed font-mono">
              Region of Interest (ROI) bitwise masking crops out unwanted background noise, processing frame vectors locally on lightweight edge devices.
            </p>
          </div>
          <div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-2">Proximity Distance Calculations</h3>
            <p className="text-xs text-foreground/60 leading-relaxed font-mono">
              Euclidean coordinate tracking monitors vehicular distances in real time, detecting impact thresholds under 100px over a multi-frame buffer.
            </p>
          </div>
          <div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-2">SMTP Emergency Alerting</h3>
            <p className="text-xs text-foreground/60 leading-relaxed font-mono">
              Bypasses human hesitation. Nodemailer queries MongoDB records, matches responders closest to the collision site, and triggers email warnings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
