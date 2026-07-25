import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pill } from "../pill";
import { toast } from "sonner";

export function CTASection() {
  const triggerSimulation = () => {
    toast.error("🚨 RADRS ACTIVE: Simulated Vehicle Collision Detected!", {
      description: "Feed: JP_NAGAR_JNC | Confidence: 94% | Base64 snapshot logged | Responders notified via SMTP.",
      duration: 5000,
    });
  };

  return (
    <section className="py-24 md:py-32 px-4 backdrop-blur-xs border-b border-border/40">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Marker */}
        <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3">
          06 // INITIATE DEPLOYMENT
        </p>

        <h2 className="text-4xl md:text-5xl font-sentient mb-6 text-balance leading-tight">
          Turn Your Camera Network <br />
          <i className="font-light text-primary">Into a Proactive Safety Shield.</i>
        </h2>

        <p className="text-sm md:text-base text-foreground/70 mb-12 max-w-2xl mx-auto font-mono">
          RADRS replaces human reporting latency with automatic machine intelligence. Deploy on municipal edge servers, coordinate local responders, and start saving lives in seconds.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link className="contents" href="#pricing">
            <Button className="">[Deploy RADRS Core]</Button>
          </Link>
          <button
            type="button"
            onClick={triggerSimulation}
            className="contents"
          >
            <Pill className="h-17 font-mono cursor-pointer">[Test Accident Simulator]</Pill>
          </button>
        </div>
      </div>
    </section>
  );
}
