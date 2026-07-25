import { useRef, useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { 
  IconVideo, 
  IconCpu, 
  IconServer, 
  IconMailFast, 
  IconLayoutDashboard 
} from "@tabler/icons-react";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ArchitectureSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Clean and map active refs
      const activePulses = pulseRefs.current.filter(Boolean) as SVGCircleElement[];
      if (activePulses.length === 0) return;

      // Animate glowing energy pulses along the connections
      gsap.fromTo(
        activePulses,
        { x: -10, opacity: 0 },
        {
          x: 40,
          opacity: 1,
          duration: 1.8,
          repeat: -1,
          stagger: 0.3,
          ease: "power1.inOut",
          willChange: "transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      id: "01",
      icon: <IconVideo size={24} className="text-primary" />,
      title: "CCTV Edge Feed",
      desc: "Captures 1080p stream; bitwise and overlays a static ROI mask to ignore road noise.",
    },
    {
      id: "02",
      icon: <IconCpu size={24} className="text-primary" />,
      title: "YOLOv8 Engine",
      desc: "Calculates vehicle bounding box coordinate centroids and Euclidean distance intervals.",
    },
    {
      id: "03",
      icon: <IconServer size={24} className="text-primary" />,
      title: "Express Gateway",
      desc: "Receives base64 collision snapshots, updates MongoDB logs, and queries active drivers.",
    },
    {
      id: "04",
      icon: <IconMailFast size={24} className="text-primary" />,
      title: "SMTP Dispatch",
      desc: "Automated Nodemailer triggers priority HTML emails with direct operator client links.",
    },
    {
      id: "05",
      icon: <IconLayoutDashboard size={24} className="text-primary" />,
      title: "Crisis Console",
      desc: "Operator dashboard polls server metrics, showing crash frames and nearby ambulance options.",
    },
  ];

  return (
    <section id="architecture" className="py-24 md:py-32 px-4 bg-background border-b border-border/40 scroll-mt-24">
      <div ref={containerRef} className="max-w-6xl mx-auto">
        {/* Section Marker */}
        <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3 text-center md:text-left">
          03 // SYSTEM ARCHITECTURE
        </p>

        <h2 className="text-4xl md:text-5xl font-sentient mb-16 text-balance text-center md:text-left leading-tight">
          A Lightweight Pipeline. <br />
          <i className="font-light text-primary">Uncompromising Reliability.</i>
        </h2>

        {/* Horizontal Pipeline Steps */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-3">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex flex-col lg:flex-row items-center w-full lg:w-auto">
              {/* Step Card */}
              <div className="flex flex-col items-start bg-foreground/[0.02] border border-border/40 rounded-2xl p-5 w-full lg:w-[190px] h-[190px] justify-between shadow-md hover:border-primary/30 transition-all duration-300">
                <div className="flex justify-between items-center w-full">
                  <div className="p-2 bg-foreground/5 rounded-xl border border-border/30">
                    {step.icon}
                  </div>
                  <span className="font-mono text-[10px] text-foreground/40">{step.id}</span>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-[10px] text-foreground/50 leading-relaxed font-mono">{step.desc}</p>
                </div>
              </div>

              {/* Connector Arrow with pulse dot (hide on last item) */}
              {idx < steps.length - 1 && (
                <div className="flex items-center justify-center h-12 w-12 lg:h-8 lg:w-[35px] relative">
                  {/* Desktop Right Arrow */}
                  <svg className="hidden lg:block w-[30px] h-6 overflow-visible" fill="none">
                    <line x1="0" y1="12" x2="30" y2="12" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                    <polygon points="30,12 24,8 24,16" fill="rgba(255,255,255,0.15)" />
                    <circle
                      ref={(el) => {
                        pulseRefs.current[idx] = el;
                      }}
                      cx="0"
                      cy="12"
                      r="3.5"
                      fill="#EF4444"
                      className="shadow-glow"
                    />
                  </svg>
                  {/* Mobile Down Arrow */}
                  <svg className="lg:hidden w-6 h-[30px] overflow-visible" fill="none">
                    <line x1="12" y1="0" x2="12" y2="30" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
                    <polygon points="12,30 8,24 16,24" fill="rgba(255,255,255,0.15)" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-16 text-base md:text-lg text-foreground/70 max-w-4xl text-center lg:text-left leading-relaxed">
          Cloud-optional architecture. The YOLOv8 model runs completely offline at the edge. The system only transmits metadata and incident images during crash flags, maintaining strict network bandwith quotas and absolute operational security.
        </p>
      </div>
    </section>
  );
}
