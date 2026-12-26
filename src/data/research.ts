import type { Paper } from "./types";

// Newest first. To add a paper, copy one block and edit it.
// "abstract" is optional: when present it shows behind an "Abstract" toggle.
export const research: Paper[] = [
  {
    title:
      "Computational Design and Off-Target Prediction of CRISPR-Cas9 Guide RNAs Targeting KRAS G12C in Lung Cancer",
    authors: "Ismael Lourenço",
    venue: "Independent research",
    year: "2026",
    type: "Original research",
    status: "In progress",
    summary:
      "Designing and ranking guide RNAs that tell the KRAS G12C mutant apart from the healthy gene, with off-target prediction, efficiency modelling and molecular dynamics of the guide-DNA complex.",
  },
  {
    title: "Overcoming CRISPR Delivery Barriers in Lung Cancer: A Review",
    authors: "Ismael Lourenço",
    venue: "Preprints.org",
    year: "2026",
    type: "Review",
    status: "Preprint",
    summary:
      "A narrative review of what stops CRISPR from reaching lung tumours: the mucus layer, mucociliary clearance and immune surveillance, and the delivery strategies built to get past each one.",
    abstract: "",
    links: [
      { label: "DOI", url: "https://doi.org/10.20944/preprints202612.1453.v1" },
    ],
  },
  {
    // TODO: confirm the exact title and add the DOI link when it is issued.
    title: "Personalized Neoantigen mRNA Cancer Vaccines: A Review",
    authors: "Ismael Lourenço",
    venue: "Preprint",
    year: "2026",
    type: "Review",
    status: "Preprint",
    summary:
      "How personalised mRNA vaccines train the immune system against each patient's own tumour mutations, from neoantigen selection to clinical results so far.",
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
      "An experimental proposal using virus-like particles to deliver CRISPR to lung tumours with fewer off-target edits and deeper tumour penetration.",
    highlight: "4th place overall (tie) out of 50+ submissions, plus 3 honourable mentions",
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
