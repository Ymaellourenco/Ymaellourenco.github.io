import type { Paper } from "./types";

// Newest first. To add a paper, copy one block and edit it.
// "abstract" is optional: when present it shows behind an "Abstract" toggle.
// "details" are short facts shown as a list. "cite" adds a Copy citation button.
export const research: Paper[] = [
  {
    title:
      "Computational Design and Off-Target Prediction of CRISPR-Cas9 Guide RNAs Targeting KRAS G12C in Lung Cancer",
    authors: "Ismael Lourenço",
    venue: "Independent Researcher, Portugal",
    year: "2026",
    type: "Original research",
    status: "In progress",
    summary:
      "Computational original research that designs and ranks guide RNAs able to tell the KRAS G12C mutant apart from the healthy gene. It picks up the problem set out in my review below.",
    details: [
      "Guide design and off-target prediction with CRISPOR",
      "Editing efficiency modelling with Predict2 / DeepPrime",
      "Molecular dynamics of the guide-DNA hybrid in OpenMM (10 ns replicas)",
      "Structure preparation and analysis in ChimeraX",
    ],
  },
  {
    title: "Overcoming CRISPR Delivery Barriers in Lung Cancer: A Review",
    authors: "Ismael Lourenço",
    venue: "Preprints.org · Independent Researcher, Portugal",
    year: "2026",
    type: "Review",
    status: "Preprint",
    summary:
      "A narrative review that follows Cas9 ribonucleoprotein delivery barrier by barrier, from the mucus gel to the nucleus. It identifies a concrete gap: I found no study that delivered RNP through the airway and measured editing in the malignant cells of an established lung tumour.",
    details: [
      "26 pages, 72 references, 2 figures and 3 tables",
      "Documented searches (Oct 2026) in PubMed, Europe PMC, Semantic Scholar, OpenAlex, Lens, CORE and Cochrane",
      "Evidence map showing where each study misses the four conditions of the gap",
    ],
    abstract: "",
    cite: "Lourenço, I. (2026). Overcoming CRISPR Delivery Barriers in Lung Cancer: A Review. Preprints. https://doi.org/10.20944/preprints202612.1453.v1",
    links: [
      { label: "DOI", url: "https://doi.org/10.20944/preprints202612.1453.v1" },
      { label: "Read on Preprints.org", url: "https://www.preprints.org/manuscript/202612.1453/v1" },
    ],
  },
  {
    title:
      "Virus-Like Particle-Mediated CRISPR Delivery: A Strategy to Reduce Off-Target Effects and Improve Tumor Penetration in Lung Cancer",
    authors: "Ismael Lourenço",
    venue: "MedSTEMPowered Summer 2026 Research Symposium",
    year: "2026",
    type: "Research proposal",
    status: "Presented",
    summary:
      "An experimental proposal using virus-like particles to deliver CRISPR to lung tumours with fewer off-target edits and deeper tumour penetration. Presented in person under the theme \"Conquering the World's Greatest Global Health Threats with Innovation\".",
    details: [
      "Literature review, hypothesis, methods with a mouse xenograft model, predicted results and discussion",
      "Four original figures made in BioRender",
      "Written in the Future M.D.s+ in STEM program, mentored by Davina Premraj and Tehmeena S.",
    ],
    highlight:
      "4th place overall (tie) out of 50+ submissions · Honourable Mention in Cellular Biology & Genetics · Writing & Composition Excellence · Speaking & Presentation Excellence",
  },
  {
    // TODO: confirm the exact title and add the DOI link when it is issued.
    title: "Personalized Neoantigen mRNA Cancer Vaccines: A Review",
    authors: "Ismael Lourenço",
    venue: "Preprint · DOI pending",
    year: "2026",
    type: "Review",
    status: "Preprint",
    summary:
      "How personalised mRNA vaccines train the immune system against each patient's own tumour mutations, from neoantigen selection to clinical results so far.",
  },
  {
    // TODO: replace with the exact title of your PAI writeup.
    title: "How Well Do Elo Ratings Predict Chess Results? A Calibration Study on Lichess Games",
    authors: "Ismael Lourenço",
    venue: "Stanford, Probability for Artificial Intelligence (final project)",
    year: "2026",
    type: "Course project",
    summary:
      "Testing whether the win probabilities implied by Elo ratings match what actually happens, using games from the Lichess open database.",
  },
];
