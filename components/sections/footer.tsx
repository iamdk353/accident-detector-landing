import Link from "next/link";

export function FooterSection() {
  return (
    <footer className="py-16 px-4 bg-background border-t border-border/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-around mb-12">
          <div>
            <h3 className="font-semibold mb-4 text-xs font-mono text-primary uppercase">RADRS Pipeline</h3>
            <ul className="space-y-2 text-xs font-mono text-foreground/60">
              <li>
                <Link
                  href="#problem"
                  className="hover:text-foreground/100 transition-colors"
                >
                  The Response Gap
                </Link>
              </li>
              <li>
                <Link
                  href="#solution"
                  className="hover:text-foreground/100 transition-colors"
                >
                  YOLOv8 Edge Feed
                </Link>
              </li>
              <li>
                <Link
                  href="#architecture"
                  className="hover:text-foreground/100 transition-colors"
                >
                  System Architecture
                </Link>
              </li>
              <li>
                <Link
                  href="#comparison"
                  className="hover:text-foreground/100 transition-colors"
                >
                  Time Latency Check
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-xs font-mono text-primary uppercase">Resources</h3>
            <ul className="space-y-2 text-xs font-mono text-foreground/60">
              <li>
                <Link
                  href="/docs"
                  className="hover:text-foreground/100 transition-colors"
                >
                  Technical Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com/iamdk353/radrs"
                  className="hover:text-foreground/100 transition-colors"
                >
                  GitHub Repository
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-foreground/60">
          <p>&copy; {new Date().getFullYear()} RADRS.</p>
          <p className="mt-4 md:mt-0 text-center md:text-right">
            Real-Time Accident Detection and Response System. Open-Source AI Emergency Response Pipeline.
          </p>
        </div>
      </div>
    </footer>
  );
}
