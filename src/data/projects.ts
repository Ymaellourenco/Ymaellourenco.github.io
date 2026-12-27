import type { Project } from "./types";

// "image" is optional: put a screenshot in public/images/ and set e.g. "/images/sos-mais.png".
export const projects: Project[] = [
  {
    name: "SOS Mais",
    tagline: "Emergency preparedness and response app for Portugal",
    year: "2026",
    status: "Live on Google Play",
    description:
      "Born from the Serra da Estrela wildfires, where my family lives, and from what I saw in a hospital emergency department. An AI assistant guides people step by step in an emergency, with real-time fire, flood, earthquake and storm alerts, offline guides, an emergency medical profile, a 72-hour preparedness list and voice guidance for people with sight, hearing or reading difficulties. Includes the five official \"Aldeia Segura, Pessoas Seguras\" wildfire guides. Privacy by design: the health profile, emergency contacts and guides never leave the phone, and there is no user account. Presented to municipal leaders, universities and a TV broadcaster.",
    tags: ["React", "TypeScript", "Capacitor", "Node.js", "AI"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=pt.sosmais.app" },
    ],
  },
  {
    name: "Lusíada",
    tagline: "Home voice companion for elderly people living alone",
    year: "2026",
    status: "Prototype",
    description:
      "A voice assistant that keeps older people company and answers everyday questions (the time, medication, the weather), easing loneliness and taking non-urgent calls off emergency lines. It started from a real fact: some older people call emergency lines just to ask the time.",
    tags: ["Voice AI", "Hardware", "Healthy ageing"],
  },
  {
    name: "PictoVoice",
    tagline: "Communication board for people who cannot speak",
    year: "2026",
    status: "Live web app",
    description:
      "Word tiles with pictograms, emoji or personal photos that speak aloud and work offline, made for people with communication needs, such as cerebral palsy.",
    tags: ["Accessibility", "AAC", "Web app"],
    links: [
      { label: "Open app", url: "https://pictovoice.onrender.com" },
      { label: "Code", url: "https://github.com/Ymaellourenco/pictovoice" },
    ],
  },
  {
    name: "AI Firefighting Drone",
    tagline: "Concept for early wildfire detection and response",
    year: "2024",
    status: "Concept",
    description:
      "An AI-powered drone concept to spot and help fight wildfires early, designed alongside SOS Mais for Portugal's fire seasons.",
    tags: ["AI", "Drones", "Wildfires"],
  },
  {
    // TODO: add the book's title, year and where it can be found.
    name: "Book on Sustainability",
    tagline: "Explaining sustainability to people outside the field",
    year: "2023",
    status: "Book",
    description:
      "A book on sustainability that grew out of my final school project, an explanatory manual on recyclable materials (16/20). The same line continued in the UN-Habitat climate action campaign.",
    tags: ["Writing", "Sustainability"],
  },
  {
    name: "Websites for Local Businesses",
    tagline: "Five live sites and a streamer landing page",
    year: "Freelance",
    status: "Live",
    description:
      "Designed, built and deployed five websites for local businesses and a landing page for a streamer, from design to hosting.",
    tags: ["React", "TypeScript", "Vite", "Vercel", "Hostinger"],
  },
  {
    name: "HealthPlus Patient Kiosk",
    tagline: "Stanford Code in Place final project",
    year: "2026",
    status: "Completed",
    description:
      "A healthcare-themed Python console application that checks patients in and guides them through a visit.",
    tags: ["Python", "Stanford"],
  },
];
