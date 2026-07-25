import CardSwap, { Card } from "../CardSwap";
import {
  IconEyeCode,
  IconSend,
  IconAppWindow,
} from "@tabler/icons-react";

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="py-20 md:py-24 px-4 bg-background border-b border-border/40"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 justify-between">
        <div className="flex-1 max-w-2xl">
          {/* Section Marker */}
          <p className="font-mono text-xs text-primary uppercase tracking-widest mb-3">
            04 // RADRS VS LEGACY DISPATCH
          </p>

          <h2 className="text-4xl md:text-5xl font-sentient mb-4 text-balance">
            Every Second Saved <br />
            <i className="font-light text-primary">Preserves a Life.</i>
          </h2>
          <p className="text-foreground/60 mb-8 text-sm md:text-base font-mono">
            Compare traditional bystander emergency dispatch paths with the automated RADRS computer vision pipeline.
          </p>

          {/* Dual Timelines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8 font-mono text-[10px] leading-relaxed">
            {/* Legacy Timeline */}
            <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
              <p className="text-red-500 font-bold mb-3 uppercase tracking-wider">Legacy Response</p>
              <ul className="space-y-2 text-foreground/70">
                <li className="flex justify-between"><span>[0.0m] Collision occurs</span> <span className="text-red-500/50">●</span></li>
                <li className="flex justify-between"><span>[1.5m] Bystander processes crash</span> <span className="text-red-500/50">●</span></li>
                <li className="flex justify-between"><span>[3.0m] Dialing 911 dispatch queue</span> <span className="text-red-500/50">●</span></li>
                <li className="flex justify-between"><span>[5.5m] Operator processes details</span> <span className="text-red-500/50">●</span></li>
                <li className="flex justify-between"><span>[9.5m] First responders dispatched</span> <span className="text-red-500/50">●</span></li>
              </ul>
              <div className="border-t border-red-500/20 mt-4 pt-2 flex justify-between items-center text-xs font-bold text-red-500">
                <span>TOTAL DELAY</span>
                <span>~ 9.5 MINS</span>
              </div>
            </div>

            {/* RADRS Timeline */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
              <p className="text-emerald-400 font-bold mb-3 uppercase tracking-wider">RADRS Pipeline</p>
              <ul className="space-y-2 text-foreground/70">
                <li className="flex justify-between"><span>[0.0s] Collision occurs</span> <span className="text-emerald-400/50">●</span></li>
                <li className="flex justify-between"><span>[0.4s] Coordinate proximity breach</span> <span className="text-emerald-400/50">●</span></li>
                <li className="flex justify-between"><span>[1.0s] Snapshot base64 compiled</span> <span className="text-emerald-400/50">●</span></li>
                <li className="flex justify-between"><span>[1.8s] Nodemailer query SMTP push</span> <span className="text-emerald-400/50">●</span></li>
                <li className="flex justify-between"><span>[2.5s] First Responder driver alerted</span> <span className="text-emerald-400/50">●</span></li>
              </ul>
              <div className="border-t border-emerald-500/20 mt-4 pt-2 flex justify-between items-center text-xs font-bold text-emerald-400">
                <span>TOTAL DELAY</span>
                <span>~ 2.5 SECS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card Swap Section */}
        <div
          style={{ height: "350px", position: "relative" }}
          className="w-full max-w-[320px] mx-auto lg:mx-0 lg:mr-12 shrink-0 self-center lg:self-auto"
        >
          <CardSwap
            cardDistance={40}
            verticalDistance={50}
            delay={4000}
            pauseOnHover={false}
            width={280}
            height={260}
          >
            <Card className="p-5 border border-border/40 hover:border-primary/50 transition-all duration-300">
              <div className="w-full pb-3 flex items-center border-b border-border/40 mb-3">
                <IconEyeCode className="text-primary" size={20} />
                <p className="pl-3 font-semibold text-xs font-mono">01 // Edge YOLOv8</p>
              </div>

              <ul className="space-y-2 text-[10px] text-foreground/75 list-disc pl-4 font-mono leading-relaxed">
                <li>Ultralytics YOLOv8 vehicle detection.</li>
                <li>Custom ROI masking overlay using OpenCV.</li>
                <li>Euclidean distance checking triggers on 3 frames of proximity breach.</li>
              </ul>
            </Card>
            <Card className="p-5 border border-border/40 hover:border-primary/50 transition-all duration-300">
              <div className="w-full pb-3 flex items-center border-b border-border/40 mb-3">
                <IconSend className="text-primary" size={20} />
                <p className="pl-3 font-semibold text-xs font-mono">02 // SMTP Auto-Alert</p>
              </div>

              <ul className="space-y-2 text-[10px] text-foreground/75 list-disc pl-4 font-mono leading-relaxed">
                <li>Express backend accepts POST with base64 data.</li>
                <li>Mongoose schemas store location, snapshot, and severity.</li>
                <li>Nodemailer dispatches automated notifications to local stations.</li>
              </ul>
            </Card>
            <Card className="p-5 border border-border/40 hover:border-primary/50 transition-all duration-300">
              <div className="w-full pb-3 flex items-center border-b border-border/40 mb-3">
                <IconAppWindow className="text-primary" size={20} />
                <p className="pl-3 font-semibold text-xs font-mono">03 // Crisis Console</p>
              </div>

              <ul className="space-y-2 text-[10px] text-foreground/75 list-disc pl-4 font-mono leading-relaxed">
                <li>React TypeScript operator frontend dashboard.</li>
                <li>Polls the server database logs at 5s intervals.</li>
                <li>Displays screenshots, collision parameters, and local ambulance contacts.</li>
              </ul>
            </Card>
          </CardSwap>
        </div>
      </div>
    </section>
  );
}
