import type { Link } from "./types";

export const profile = {
  name: "Ismael Lourenço",
  initials: "IL",
  headline: "Aspiring physician, independent researcher and self-taught developer.",
  location: "Portugal",
  // Put your photo in public/images/ and set the path, e.g. "/images/ismael.jpg".
  photo: "",
  bio: [
    "I am from Lisbon, Portugal, and I am preparing to study in the United States on the way to becoming a surgeon. I volunteer at Hospital de São Teotónio (ULS Viseu Dão-Lafões), in the emergency department, outpatient clinics and the oncology day hospital.",
    "My research looks at gene editing in lung cancer: how to get CRISPR past the lung's natural defences, and how to design guide RNAs for KRAS G12C. I publish as an independent researcher.",
    "I also build software for real problems I see around me, from wildfires in the Serra da Estrela to people who cannot speak. SOS Mais, my emergency app, is live on Google Play.",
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
