export const Logo = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Outer Pulse/Radar Ring */}
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 8"
        className="opacity-30"
        style={{ transformOrigin: "center" }}
      />
      {/* Inner Radar Ring */}
      <circle
        cx="50"
        cy="50"
        r="28"
        stroke="#EF4444"
        strokeWidth="1.5"
        strokeDasharray="2 4"
        className="opacity-60"
      />
      {/* Shield/Target Icon in the center */}
      <path
        d="M50 22C58.5 22 66 26.5 66 26.5V47C66 60.5 50 71 50 71C50 71 34 60.5 34 47V26.5C34 26.5 41.5 22 50 22Z"
        fill="currentColor"
        className="text-foreground"
      />
      {/* Warning Triangle inside the shield */}
      <path
        d="M50 35L59 52H41L50 35Z"
        fill="#EF4444"
      />
      {/* Exclamation point inside warning triangle */}
      <rect x="49" y="41" width="2" height="6" rx="1" fill="white" />
      <circle cx="50" cy="49" r="1" fill="white" />
    </svg>
  );
};
