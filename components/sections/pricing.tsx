const plans = [
  {
    name: "Edge Node (Community)",
    toneClass: "bg-emerald-400",
    price: "Free",
    audience: "For local CCTV edge deployments.",
    features: [
      "Ultralytics YOLOv8n object detection model",
      "OpenCV Region of Interest (ROI) mask editor",
      "Euclidean vehicle proximity collision logic",
      "Local SQLite file logs",
      "Basic SMTP email alert notifications",
    ],
  },
  {
    name: "Municipal Cloud",
    toneClass: "bg-blue-400",
    price: "₹4,099 / month",
    audience: "For city-wide CCTV traffic feeds.",
    features: [
      "Up to 250 concurrent IP camera channels",
      "Crisis operator console React dashboard",
      "Dynamic MongoDB database logging",
      "Nodemailer dispatch to nearest responders",
      "Real-time SMS alerts to municipal crew",
      "Standard email support",
    ],
    featured: true,
  },
  {
    name: "Emergency Dispatch",
    toneClass: "bg-red-400",
    price: "Custom Pricing",
    audience: "For state-wide dispatch integrations.",
    features: [
      "Everything in Municipal Cloud",
      "Unlimited concurrent IP feeds",
      "Direct legacy Computer-Aided Dispatch (CAD) integration",
      "Custom-trained YOLO models for camera angles",
      "Automated thermal-imaging crash adapters",
      "99.9% uptime routing SLA guarantee",
      "24/7 dedicated support engineer",
    ],
  },
];

export function PricingSection() {
  return <></>;
}
