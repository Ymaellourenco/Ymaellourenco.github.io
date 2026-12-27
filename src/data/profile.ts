import type { Link } from "./types";

export const profile = {
  name: "Ismael Lourenço",
  initials: "IL",
  headline: "Aspiring physician, independent researcher and self-taught developer.",
  location: "Portugal",
  // Photo lives in public/images/. Path without a leading slash.
  photo: "images/ismael.jpg",
  // About, in my own voice. Each string is one paragraph.
  bio: [
    "I'm from Lisbon, and part of me lives in a small village in the Serra da Estrela, where my family is from. At school I was never the student teachers pointed to, and I finished at almost 19 without a plan.",
    "Then a friend who had just started medicine began calling me twice a week. He told me about anatomy, neurology, the exams he failed and the things that scared him. Somewhere in those calls I got curious, and I started learning on my own, one course at a time, just because I wanted to know more.",
    "That curiosity became a plan: study in the United States, become a doctor, and come back home to practise. My rule is simple. I don't fully believe I can do it, but I do it anyway and see what happens.",
  ],
  // Second sign: who I am outside the CV.
  outside: [
    "I've been in the pool every week since I was four, and I've played the violin for almost three years.",
    "As a teenager I went to watch and photograph the summer wildfires near my family's village. That memory later became the idea for SOS Mais. I like finding a real problem close to me and building something for it.",
    "The hospital surprised me most: I walked in thinking doctors were untouchable and found people who were warm, funny and happy to explain.",
  ],

  email: "Ismaellourenco227@gmail.com",
  // Set to "/cv.pdf" once you place your CV at public/cv.pdf.
  cv: "",
  links: [
    { label: "ORCID", url: "https://orcid.org/0009-0000-3114-5585" },
    { label: "GitHub", url: "https://github.com/Ymaellourenco" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ismael-louren%C3%A7o" },
    { label: "Behance", url: "https://www.behance.net/Ismaelourenco" },
  ] as Link[],
};
