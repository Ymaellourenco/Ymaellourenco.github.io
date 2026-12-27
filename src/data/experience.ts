import type { Award, Experience, Language, SkillGroup } from "./types";

// Dates match the ones published on LinkedIn.
export const experience: Experience[] = [
  {
    role: "Hospital Volunteer",
    org: "Hospital de São Teotónio, ULS Viseu Dão-Lafões",
    place: "Viseu",
    period: "Aug 2026 to present",
    points: [
      "380+ hours in the Emergency Department, Outpatient Clinics and Oncology Day Hospital",
      "Transporting and accompanying patients to exams, guiding people through the hospital",
      "Supporting nursing and medical teams; English interpreter in medical consultations",
    ],
  },
  {
    role: "Clinical Shadowing",
    org: "Virtual and in person",
    period: "2026",
    points: [
      "31 hours of virtual shadowing, certified by Pre-Health Shadowing, across 16 sessions",
      "Physicians from Stanford, Harvard Medical School, Dana-Farber, UCSF, Johns Hopkins, Boston Children's and Mount Sinai",
      "Emergency Medicine, Cardiology, Oncology, Anesthesiology, Orthopedics, Pediatric Neurology, Infectious Diseases, Nephrology, Gastroenterology and Pharmacology",
      "In-person shadowing in a consultation at Hospital de São Teotónio; accepted for shadowing in its emergency department",
    ],
  },
  {
    role: "UN Online Volunteer",
    org: "United Nations Volunteers, UN-Habitat",
    place: "Remote",
    period: "Sep 2026 to Nov 2026",
    points: [
      "Myanmar Climate Action campaign: 120 hours over six weeks, about 20 hours a week",
      "Turned climate action messages into social media content in an international volunteer team",
      "Certificate of appreciation from UNV; BSAFE and Advanced BSAFE completed",
    ],
  },
  {
    role: "Pre-medical Program Participant",
    org: "MedSTEMPowered, Future M.D.s+ in STEM",
    place: "Remote",
    period: "Jul 2026 to Aug 2026",
    points: [
      "Selected from 300+ students; mentored research, shadowing and volunteering",
      "Research paper placed 4th of 50+ with three more distinctions",
    ],
  },
  {
    role: "First Aid Attendant",
    org: "Large assemblies and congresses",
    place: "Pavilhão Multiusos de Viseu and Valongo",
    period: "Apr 2023 to present",
    points: [
      "First aid, incident response and wellbeing checks at large events, three to four times a year, as part of a team",
      "At these events for about five years, first in public reception",
    ],
  },
  {
    role: "Community Volunteer and Public Speaker",
    org: "Community association",
    period: "Apr 2020 to present",
    points: [
      "Prepared readings and five-minute talks to assemblies once or twice a month, with ongoing communication training",
      "Two talks to audiences of about 700 people at congresses",
      "Weekly door-to-door outreach, starting conversations with people I do not know",
    ],
  },
  {
    role: "Volunteer",
    org: "Câmara Municipal de Viseu",
    place: "Feira de São Mateus",
    period: "2026",
    points: ["Accompanying visually impaired visitors; participation certificate signed by the Mayor of Viseu"],
  },
  {
    role: "Construction Assistant (volunteer)",
    org: "Volunteer construction projects",
    period: "Oct 2025 to Apr 2026",
    points: ["Hands-on support on construction sites"],
  },
  {
    role: "Design Intern",
    org: "Epikus, Visor and Tipografia Montes Hermínios",
    place: "Guarda",
    period: "2022 to 2023",
    points: [
      "Epikus (advertising): logos, video editing, laser engraving, paper and vinyl cutting, client contact",
      "Visor: graphic design, photography and photo editing",
      "Tipografia Montes Hermínios: print production",
    ],
  },
];

export const education: Experience[] = [
  {
    role: "Multimedia Technician (EQF Level 4)",
    org: "Escola Profissional da Serra da Estrela",
    place: "Seia",
    period: "2020 to 2023",
    points: [
      "Final grade 14/20; 600 hours of workplace training graded 18/20",
      "Final project: an explanatory manual on using recyclable materials (16/20)",
    ],
  },
  {
    role: "Stanford Online Courses",
    org: "Stanford University, School of Engineering",
    place: "Online",
    period: "2026",
    points: [
      "Code in Place (Chris Piech and Mehran Sahami): Python, weekly live sessions, section leader Drubo Nath",
      "Probability for Artificial Intelligence: six weeks, building apps with coding agents",
    ],
  },
];

export const awards: Award[] = [
  {
    title: "4th place overall (tie)",
    event: "MedSTEMPowered Summer 2026 Research Symposium",
    year: "2026",
    detail: "Out of 50+ submissions",
  },
  {
    title: "Honourable Mention, Cellular Biology & Genetics",
    event: "MedSTEMPowered Summer 2026 Research Symposium",
    year: "2026",
  },
  {
    title: "Writing & Composition Excellence",
    event: "MedSTEMPowered Summer 2026 Research Symposium",
    year: "2026",
  },
  {
    title: "Speaking & Presentation Excellence",
    event: "MedSTEMPowered Summer 2026 Research Symposium",
    year: "2026",
  },
  {
    title: "Participant",
    event: "Code for Change Hackathon (Devpost)",
    year: "2026",
  },
];

export const skills: SkillGroup[] = [
  {
    group: "Research",
    skills: ["Research", "Scientific Writing", "CRISPR-Cas9", "Computational Biology", "Molecular Dynamics", "Bioinformatics", "Scientific Illustration", "Laboratory Skills"],
  },
  {
    group: "Dry lab tools",
    skills: ["CRISPOR", "Predict2 / DeepPrime", "OpenMM", "ChimeraX", "WSL2 / Linux", "conda", "Python", "BioRender", "Illustrator", "Blender", "Cinema 4D"],
  },
  {
    group: "Clinical",
    skills: ["First Aid / BLS-AED", "Emergency Medicine", "Patient Care", "Medical Interpreting", "Disaster Preparedness"],
  },
  {
    group: "Building",
    skills: ["React", "TypeScript", "JavaScript", "Vite", "Node.js", "Express", "Tailwind CSS", "Framer Motion", "Firebase", "Capacitor", "Mobile App Development", "UI/UX Design", "Graphic Design"],
  },
  {
    group: "People",
    skills: ["Public Speaking", "Volunteering", "Technical Documentation", "Sustainability", "Climate Action"],
  },
];

export const languages: Language[] = [
  { name: "Portuguese", level: "Native" },
  { name: "English", level: "Fluent · B2.1 certificate" },
  { name: "Spanish", level: "Working knowledge" },
  { name: "French", level: "Basic to intermediate" },
];
