"use client";

import Link from "next/link";
import { useState } from "react";

function CodeBlock({ title, code }: { title?: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-foreground/5 border border-border/40 rounded-lg overflow-hidden my-3">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/40">
        <p className="text-xs text-foreground/60 font-mono">{title}</p>
        <button
          type="button"
          onClick={handleCopy}
          className="text-[10px] uppercase tracking-widest bg-primary/20 text-primary px-2 py-1 rounded hover:bg-primary/30 transition-colors cursor-pointer"
          aria-label="Copy code block"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="px-4 py-3 text-sm text-foreground/80 overflow-x-auto">
        <code className="font-mono text-xs">{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const navItems = [
    { label: "Home", href: "/", isRoute: true },
    { label: "Overview", href: "#overview" },
    { label: "YOLOv8 Edge Node", href: "#edge-node" },
    { label: "Express API Gateway", href: "#express-gateway" },
    { label: "Incident Database Mongoose Schema", href: "#db-schema" },
    { label: "SMTP Auto-Alert Routing", href: "#smtp-routing" },
    { label: "Operator Console UI Polling", href: "#operator-console" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground py-12 md:py-16">
      <section className="container mb-8 md:mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-mono">
          RADRS Technical Docs
        </p>
        <h1 className="text-3xl md:text-5xl font-sentient mt-3">
          RADRS - Core Documentation
        </h1>
        <p className="mt-4 text-foreground/70 max-w-3xl font-mono text-sm leading-relaxed">
          The Real-Time Accident Detection and Response System (RADRS) is an AI-driven, multi-tier pipeline automating traffic collision monitoring, incident logging, and emergency responder dispatch.
        </p>
      </section>

      <section className="container grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
        {/* Mobile menu toggle */}
        <div className="lg:hidden">
          <details className="bg-foreground/5 border border-border/40 rounded-lg px-4 py-3">
            <summary className="cursor-pointer text-sm text-foreground/70 font-mono">
              Documentation Menu
            </summary>
            <div className="mt-3 space-y-2 text-sm text-foreground/60 font-mono">
              {navItems.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block hover:text-foreground"
                  >
                    {item.label}
                  </a>
                )
              )}
            </div>
          </details>
        </div>

        {/* Sidebar Nav */}
        <aside className="hidden lg:block border-r border-border/20 pr-6">
          <div className="sticky top-24 space-y-4 text-xs font-mono text-foreground/60">
            <p className="text-foreground/40 uppercase tracking-[0.2em] font-bold">
              Sections
            </p>
            {navItems.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="block hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        </aside>

        {/* Technical Content */}
        <div className="space-y-16 max-w-4xl">
          {/* Overview */}
          <section id="overview" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              System Overview
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              RADRS replaces manual incident identification. When collisions occur, the latency to dispatch is minimized using three integrated components:
            </p>
            <ol className="list-decimal pl-5 text-foreground/70 space-y-2 font-mono text-xs">
              <li>
                <strong>Python AI Edge Agent:</strong> Interfaces with local CCTV IP streams, executing Ultralytics YOLOv8 object classification and proximity analytics inside a bitwise ROI (Region of Interest) mask.
              </li>
              <li>
                <strong>Express API Gateway Server:</strong> Receives event logs, captures base64 screenshots, commits metrics to MongoDB, and automatically searches responder contacts.
              </li>
              <li>
                <strong>React Operator Dashboard:</strong> Polling console displaying live collision tables, screenshots, and communication links to local responder crews.
              </li>
            </ol>
          </section>

          {/* Edge Node (Python + OpenCV + YOLO) */}
          <section id="edge-node" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              01 // YOLOv8 Python Edge Agent
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              The Edge Agent processes real-time frame feeds. First, it isolates the road coordinates using a bitwise mask to prevent false detections from overhead signs or peripheral movements.
            </p>
            <CodeBlock
              title="detection_pipeline.py"
              code={`import cv2
from ultralytics import YOLO
import math

model = YOLO("yolov8n.pt")
mask = cv2.imread("mask/basavangudi.png", cv2.IMREAD_GRAYSCALE)

def process_frame(frame, mask_file):
    # Bitwise masking overlays roadway coordinates
    masked_frame = cv2.bitwise_and(frame, frame, mask=mask_file)
    results = model(masked_frame, conf=0.40)
    
    vehicles = []
    for box in results[0].boxes:
        if box.cls == 2: # Car class in COCO dataset
            x1, y1, x2, y2 = box.xyxy[0]
            cx, cy = int((x1 + x2)/2), int((y1 + y2)/2)
            vehicles.append((cx, cy))
            
    # Calculate Euclidean distance between every pair of vehicles
    for i in range(len(vehicles)):
        for j in range(i + 1, len(vehicles)):
            dist = math.sqrt((vehicles[i][0] - vehicles[j][0])**2 + (vehicles[i][1] - vehicles[j][1])**2)
            if dist < 100:
                # Proximity breach flagged!
                return True, frame
    return False, frame`}
            />
          </section>

          {/* Express Server API Gateway */}
          <section id="express-gateway" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              02 // Node.js Express Server
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              The Node.js server serves as the API gateway. It accepts base64 data payloads, saves incident screenshots, logs details to MongoDB database schemas, and triggers SMTP routing.
            </p>
            <CodeBlock
              title="server.js"
              code={`const express = require("express");
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");
const Incident = require("./models/Incident");

const app = express();
app.use(express.json({ limit: "50mb" })); // Support large base64 image strings

app.post("/api/incidents", async (req, res) => {
  const { location, image, severity } = req.body;
  
  try {
    const newIncident = new Incident({
      location,
      image, // Base64 Data URL string
      severity,
      timestamp: new Date()
    });
    
    await newIncident.save();
    
    // Trigger automated alerting
    await dispatchAlert(newIncident);
    
    res.status(201).json({ success: true, incidentId: newIncident._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});`}
            />
          </section>

          {/* Mongoose Database Schema */}
          <section id="db-schema" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              03 // Incident Database Mongoose Schema
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              Mongoose schemas define the structure of logged collisions and ambulance responder records:
            </p>
            <CodeBlock
              title="models/Incident.js"
              code={`const mongoose = require("mongoose");

const IncidentSchema = new mongoose.Schema({
  location: { type: String, required: true },
  image: { type: String, required: true }, // Base64 collision frame
  severity: { type: String, enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"], default: "HIGH" },
  timestamp: { type: Date, default: Date.now },
  ambulanceRequested: { type: Boolean, default: false }
});

module.exports = mongoose.model("Incident", IncidentSchema);`}
            />
          </section>

          {/* Nodemailer SMTP Router */}
          <section id="smtp-routing" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              04 // Nodemailer SMTP Alerts
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              When an incident is saved, Nodemailer automatically queries ambulance crews registered near the incident location and dispatches immediate notification emails.
            </p>
            <CodeBlock
              title="dispatch_system.js"
              code={`const nodemailer = require("nodemailer");
const AmbulanceDriver = require("./models/AmbulanceDriver");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD
  }
});

async function dispatchAlert(incident) {
  // Query driver registered under matching location
  const drivers = await AmbulanceDriver.find({ location: incident.location });
  
  for (let driver of drivers) {
    const mailOptions = {
      from: process.env.SMTP_EMAIL,
      to: driver.email,
      subject: \`🚨 EMERGENCY CRITICAL ALERT: Collision at \${incident.location}\`,
      html: \`
        <h2>COLLISION FLAG DETECTED BY RADRS AI</h2>
        <p><strong>Location:</strong> \${incident.location}</p>
        <p><strong>Time:</strong> \${incident.timestamp}</p>
        <p><strong>Severity:</strong> \${incident.severity}</p>
        <hr />
        <p><a href="http://localhost:3000/docs#operator-console">View Incident Dashboard</a></p>
      \`
    };
    await transporter.sendMail(mailOptions);
  }
}`}
            />
          </section>

          {/* Operator Console React Dashboard Polling */}
          <section id="operator-console" className="space-y-4 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-sentient text-primary">
              05 // Operator Console React Polling
            </h2>
            <p className="text-foreground/70 leading-relaxed font-mono text-xs">
              The React operator dashboard polls the Express GET endpoint every 5 seconds to keep the incident interface up-to-date in real time.
            </p>
            <CodeBlock
              title="IncidentList.tsx"
              code={`import { useState, useEffect } from "react";
import axios from "axios";

export function IncidentList() {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/incidents");
        setIncidents(response.data);
      } catch (err) {
        console.error("Failed to poll incidents", err);
      }
    };

    fetchIncidents();
    const interval = setInterval(fetchIncidents, 5000); // 5 second polling interval
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid gap-6">
      {incidents.map((incident: any) => (
        <div key={incident._id} className="border border-red-500/20 bg-red-500/5 p-4 rounded-xl">
          <h4>Incident: {incident.location}</h4>
          <p>Severity: {incident.severity}</p>
          <img src={incident.image} alt="Accident snapshot" className="w-full max-w-md rounded" />
        </div>
      ))}
    </div>
  );
}`}
            />
          </section>
        </div>
      </section>
    </main>
  );
}
