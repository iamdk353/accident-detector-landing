import { useRef, useEffect, useLayoutEffect } from "react";
import gsap from "gsap";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const legacyTimerRef = useRef<HTMLSpanElement>(null);
  const radrsTimerRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Legacy Timer (representing minutes/seconds: 00:00 to 09:30)
      const legacyObj = { val: 0 };
      gsap.to(legacyObj, {
        val: 570, // 9.5 minutes in seconds
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        onUpdate: () => {
          if (legacyTimerRef.current) {
            const totalSecs = Math.floor(legacyObj.val);
            const mins = Math.floor(totalSecs / 60);
            const secs = totalSecs % 60;
            const minsStr = mins.toString().padStart(2, "0");
            const secsStr = secs.toString().padStart(2, "0");
            legacyTimerRef.current.innerText = `${minsStr}:${secsStr}`;
          }
        },
      });

      // Animate RADRS Timer (representing seconds: 0.0s to 2.5s)
      const radrsObj = { val: 0 };
      gsap.to(radrsObj, {
        val: 2.5,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.out",
        onUpdate: () => {
          if (radrsTimerRef.current) {
            radrsTimerRef.current.innerText = `${radrsObj.val.toFixed(1)}s`;
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem"
      className="py-24 md:py-32 px-4 bg-background border-b border-border/40 flex"
    >
      <div ref={containerRef} className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 w-full">
        <div className="flex-1 max-w-2xl">
          {/* Section Marker */}
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3">
            01 // THE RESPONSE GAP
          </p>

          <h2 className="text-4xl md:text-5xl font-sentient mb-8 text-balance leading-tight">
            Traditional Dispatch is <br />
            <i className="font-light text-primary">Costing Precious Minutes.</i>
          </h2>

          <div className="space-y-6 text-base text-foreground/80 font-mono">
            <div>
              <p className="text-foreground font-bold uppercase text-sm mb-1 text-primary/95">
                ● The Status Quo
              </p>
              <p className="pl-4 border-l border-border text-foreground/70">
                911 calling is completely human-dependent. Witnesses freeze under panic, and drivers are often incapacitated.
              </p>
            </div>
            <div>
              <p className="text-foreground font-bold uppercase text-sm mb-1 text-primary/95">
                ● The Critical Delay
              </p>
              <p className="pl-4 border-l border-border text-foreground/70">
                Traditional emergency response takes 8 to 15 minutes to initiate dispatch. A lag that directly costs lives.
              </p>
            </div>
            <div>
              <p className="text-foreground font-bold uppercase text-sm mb-1 text-primary/95">
                ● The Blindspot
              </p>
              <p className="pl-4 border-l border-border text-foreground/70">
                Thousands of municipal traffic cameras capture crashes live—yet nobody is watching them in real time.
              </p>
            </div>
          </div>
        </div>

        {/* High-Contrast Ticking Timer Visualization */}
        <div className="flex-1 w-full max-w-[450px] bg-foreground/[0.02] border border-border/40 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-xl backdrop-blur-xs">
          <p className="font-mono text-xs uppercase tracking-wider text-foreground/40 border-b border-border/40 pb-3">
            Emergency Dispatch Latency
          </p>

          {/* Legacy Response Clock */}
          <div className="flex justify-between items-center bg-black/60 border border-border/30 rounded-xl p-4">
            <div>
              <p className="font-mono text-xs text-foreground/50 uppercase">Legacy Response</p>
              <p className="text-xs text-foreground/30">Manual Dialing &amp; Routing</p>
            </div>
            <div className="text-right">
              <span
                ref={legacyTimerRef}
                className="font-mono text-3xl font-bold text-red-500 tabular-nums shadow-sm"
              >
                00:00
              </span>
              <span className="text-[10px] text-red-500/50 block font-mono">EST. TIME ELAPSED</span>
            </div>
          </div>

          {/* RADRS Latency Clock */}
          <div className="flex justify-between items-center bg-primary/5 border border-primary/20 rounded-xl p-4">
            <div>
              <p className="font-mono text-xs text-primary uppercase">RADRS Pipeline</p>
              <p className="text-xs text-foreground/40">AI Vision &amp; Auto-Alerts</p>
            </div>
            <div className="text-right">
              <span
                ref={radrsTimerRef}
                className="font-mono text-3xl font-bold text-emerald-400 tabular-nums shadow-sm"
              >
                0.0s
              </span>
              <span className="text-[10px] text-emerald-400/50 block font-mono">AUTO DISPATCH</span>
            </div>
          </div>

          <p className="text-[11px] font-mono text-foreground/50 text-center leading-relaxed">
            * Standard traffic congestion does not trigger notifications. Dynamic proximity checks filter false flags.
          </p>
        </div>
      </div>
    </section>
  );
}
