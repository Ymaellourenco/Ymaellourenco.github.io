import type { Certificate } from "./types";

// To attach a certificate, put the PDF or image in public/certificates/
// and set file: "/certificates/name.pdf". Or set url to an online verification link.
export const certificates: Certificate[] = [
  // Computer Science
  { title: "Code in Place 2026", issuer: "Stanford University, School of Engineering", date: "2026", category: "Computer Science", note: "Taught by Chris Piech and Mehran Sahami · Final project: HealthPlus Patient Kiosk" },
  { title: "Probability for Artificial Intelligence", issuer: "Stanford University", date: "2026", category: "Computer Science", note: "Final project: Elo calibration study" },
  { title: "Certified Multimedia Technician (EQF Level 4)", issuer: "Escola Profissional da Serra da Estrela", date: "2023", category: "Computer Science" },

  // Medicine & Emergency
  { title: "Basic Life Support with AED (SBV-DAE)", issuer: "INEM model course, Coimbra", date: "2026", category: "Medicine & Emergency", note: "Score 20/20" },
  { title: "Anatomy of the Head and Spine", issuer: "Yale School of Medicine", category: "Medicine & Emergency" },
  { title: "Vital Signs: Understanding What the Body Is Telling Us", issuer: "University of Pennsylvania", category: "Medicine & Emergency" },
  { title: "Psychological First Aid", issuer: "Johns Hopkins University", category: "Medicine & Emergency" },
  { title: "Medical Emergencies: Airway, Breathing and Circulation", issuer: "University of Colorado", category: "Medicine & Emergency" },
  { title: "Become an EMT Specialization (courses 1, 3, 4, 5, 6)", issuer: "University of Colorado", category: "Medicine & Emergency", note: "Including CPR, trauma and pediatric emergencies" },
  { title: "Clinical Terminology for International and U.S. Students", issuer: "University of Pittsburgh", category: "Medicine & Emergency" },
  { title: "ECG Mastery: Blue Belt", issuer: "Medmastery", category: "Medicine & Emergency" },
  { title: "ECG Certification", issuer: "medtigo", category: "Medicine & Emergency" },

  // Research & Science
  { title: "Future M.D.s+ in STEM Program", issuer: "MedSTEMPowered", date: "2026", category: "Research & Science", note: "Selected from 300+ students" },
  { title: "Virtual Lab: 34 hours", issuer: "LabXchange (Harvard)", date: "2026", category: "Research & Science", note: "22 full simulations: gel electrophoresis, PCR, transformation, restriction digest, ligation, Western blot, protein purification, guide RNA testing" },
  { title: "Experimental Methods in Systems Biology", issuer: "Icahn School of Medicine at Mount Sinai", category: "Research & Science" },
  { title: "Biosafety: Avoiding Lab Acquired Infections", issuer: "Training-Source", category: "Research & Science" },

  // Service & Security
  { title: "UN Online Volunteer: Certificate of Recognition", issuer: "UN Volunteers, UN-Habitat Myanmar", date: "2026", category: "Service & Security", note: "120 hours, Myanmar Climate Action" },
  { title: "BSAFE", issuer: "United Nations", category: "Service & Security" },
  { title: "Advanced BSAFE", issuer: "United Nations", category: "Service & Security" },
  { title: "Municipal Volunteering", issuer: "Câmara Municipal de Viseu", date: "2026", category: "Service & Security", note: "Signed by the Mayor of Viseu" },

  // Education & Languages
  { title: "English B2.1", issuer: "Università di Napoli Federico II", category: "Education & Languages" },
  { title: "The Science of Well-Being for Teens", issuer: "Yale University", category: "Education & Languages" },
  { title: "Europe 101 Leadership Programme", issuer: "Europe 101", category: "Education & Languages" },
  { title: "IYC14 and International Youth Diplomacy Forums", issuer: "International youth programmes", category: "Education & Languages" },
];
