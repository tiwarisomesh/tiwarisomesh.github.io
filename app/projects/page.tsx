import type { Metadata } from "next";
import { EntryCard } from "@/components/entry-card";
import { PageShell, Section } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Research and side projects by me.",
  alternates: { canonical: "/projects" },
};

const projects = [
  {
    title: "Mixture of Experts Graph Transformer for Tau Identification",
    tags: ["Transformers", "MoE", "Interpretability"],
    status: "active" as const,
    // github: "https://github.com/tiwarisomesh",
    body: "Writeup and code coming soon.",
  },
  {
    title: "JetGraph AD - Anomaly Detection using Autoencoders and Graph Neural Networks",
    tags: ["Autoencoders", "Graph neural networks"],
    status: "active" as const,
    github: "https://github.com/tiwarisomesh/jetgraph-ad",
    body: "Using unsupervised learning to look for rare new-physics signals in collider events, without assuming a particular model.",
  },
  {
    title: "Neutron Star Equation of State",
    tags: ["Machine learning", "Astrophysics"],
    status: "active" as const,
    body: "Inferring the equation of state of dense matter from neutron star masses, radii and tidal deformabilities.",
  },
  {
    title: "Z and W Bosons with CMS Open Data",
    tags: ["ROOT", "LHC"],
    status: "complete" as const,
    body: "Reconstructed the Z and W boson resonances to study their properties. MITx's Computational Data Science in Physics II (8.S50.2x) ",
  },
  {
    title: "Gravitational Waves from Black Hole Mergers",
    tags: ["LIGO Open Data", "Time series"],
    status: "complete" as const,
    body: "Analysed public LIGO data to pick out the signals of merging binary black holes. Part of MITx's Computational Data Science in Physics I (8.S50.1x)",
  },
  {
    title: "Irradiation of High-Temperature Superconductors",
    tags: ["Geant4", "FLUKA", "ROOT"],
    status: "complete" as const,
    body: "Simulated electron and positron beams hitting YBCO and TBCCO superconductors. Part of Beamlines 4 Schools 2024, CERN.",
  },
];

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      lead="Research code, tools, and experiments."
      subtitle="Research and side projects"
      topic="projects"
    >
      <Section title="Selected work" wide>
        <div className="grid gap-4">
          {projects.map(({ title, tags, body, status, github }) => (
            <EntryCard
              key={title}
              title={title}
              tags={tags}
              status={status}
              github={github}
            >
              {body}
            </EntryCard>
          ))}
        </div>
      </Section>

      <Section title="Other work">
        <p className="text-muted">
          Smaller projects will be made public soon!
        </p>
      </Section>
    </PageShell>
  );
}