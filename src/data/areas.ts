import { research } from "./research";
import { projects } from "./projects";
import { awards, experience } from "./experience";
import { certificates } from "./certificates";

export type AreaItem = { label: string; sub?: string; url?: string };
export type Area = {
  id: string;
  name: string;
  icon: string;
  color: string;
  side: string;
  blurb: string;
  section: string;
  items: AreaItem[];
};

const exp = (role: string) => experience.find((e) => e.role === role);
const byCat = (cat: string) =>
  certificates.filter((c) => c.category === cat).map((c) => ({ label: c.title, sub: c.issuer }));

// The tiles that orbit the heart. Each opens a panel when clicked.
export const areas: Area[] = [
  {
    id: "research",
    name: "Research",
    icon: "dna",
    color: "#7b5cd6",
    side: "#4f3a99",
    blurb: "Gene editing in lung cancer, from CRISPR delivery to guide RNA design.",
    section: "research",
    items: research.map((r) => ({ label: r.title, sub: `${r.type} · ${r.status ?? r.year}`, url: r.links?.[0]?.url })),
  },
  {
    id: "emergency",
    name: "Emergency",
    icon: "cross",
    color: "#d9453b",
    side: "#962a24",
    blurb: "Life support, first aid at large events and an app for emergencies.",
    section: "experience",
    items: [
      { label: "Basic Life Support with AED (SBV-DAE)", sub: "INEM model, score 20/20" },
      { label: "First Aid Attendant", sub: `Large events, ${exp("First Aid Attendant")?.period}` },
      { label: "SOS Mais", sub: "Emergency app, live on Google Play" },
      ...byCat("Medicine & Emergency").filter((c) => /EMT|Emergencies|Psychological/.test(c.label)),
    ],
  },
  {
    id: "clinical",
    name: "Clinical",
    icon: "steth",
    color: "#3f8fd8",
    side: "#285f96",
    blurb: "Hospital volunteering and shadowing physicians.",
    section: "experience",
    items: [
      { label: "Hospital Volunteer", sub: "Hospital de São Teotónio, 380+ hours since Aug 2026" },
      { label: "Shadowing", sub: "31 certified hours virtual with Stanford, Harvard Medical School, Dana-Farber, UCSF, Johns Hopkins and more, plus in person in Viseu" },
      { label: "Future M.D.s+ in STEM Program", sub: "MedSTEMPowered, selected from 300+" },
    ],
  },
  {
    id: "apps",
    name: "Apps",
    icon: "phone",
    color: "#2fa37a",
    side: "#1e6e52",
    blurb: "Software for real problems: emergencies, loneliness and speech.",
    section: "projects",
    items: projects.map((p) => ({ label: p.name, sub: `${p.tagline} · ${p.status}`, url: p.links?.[0]?.url })),
  },
  {
    id: "service",
    name: "Service",
    icon: "globe",
    color: "#e0884a",
    side: "#a65a26",
    blurb: "Volunteering locally and with the United Nations.",
    section: "experience",
    items: [
      { label: "UN Online Volunteer", sub: "UN-Habitat Myanmar, 120 hours" },
      { label: "Câmara Municipal de Viseu", sub: "Accompanying visually impaired visitors" },
      { label: "Public Speaker", sub: "Community association since 2020, talks to audiences of about 700" },
      { label: "Construction Assistant", sub: "Volunteer, Oct 2025 to Apr 2026" },
    ],
  },
  {
    id: "code",
    name: "Code",
    icon: "code",
    color: "#5b6a8f",
    side: "#3b4663",
    blurb: "Self-taught developer, trained through Stanford courses.",
    section: "projects",
    items: [
      ...byCat("Computer Science"),
      { label: "GitHub", sub: "Ymaellourenco", url: "https://github.com/Ymaellourenco" },
    ],
  },
  {
    id: "awards",
    name: "Awards",
    icon: "trophy",
    color: "#d9a42b",
    side: "#94701b",
    blurb: "Recognition so far.",
    section: "awards",
    items: awards.map((a) => ({ label: a.title, sub: `${a.event}, ${a.year}` })),
  },
  {
    id: "certificates",
    name: "Certificates",
    icon: "medal",
    color: "#c2507e",
    side: "#853353",
    blurb: `${certificates.length} certificates across medicine, research, code and service.`,
    section: "certificates",
    items: ["Medicine & Emergency", "Research & Science", "Computer Science", "Service & Security", "Education & Languages"].map(
      (c) => ({ label: c, sub: `${certificates.filter((x) => x.category === c).length} certificates` }),
    ),
  },
];
