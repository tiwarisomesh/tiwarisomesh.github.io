import type { Metadata } from "next";
import { PageShell, Section } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hello. I am a second year BS-MS student at IISER Mohali with Physics and Mathematics premajors. I am interested in particle physics and machine learning.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      title="About"
      lead="A bit about me, what I study and what I am working on."
      topic="about"
    >
      <Section title="Who am I?">
        <p>
          Hello! I am Somesh Tiwari, a second year BS-MS student at the Indian Institute of Science Education and Research (IISER) Mohali with Physics and Mathematics premajors. I am interested in high energy physics and machine learning.
        </p>
      </Section>

      <Section title="Research">
        <p>
          At IIT Delhi, I am a research intern with Dr. Abhishek M. Iyer. I work on novel deep learning methods used to study the particles. At IISER Mohali, I work with Dr. Satyajit Jena on using machine learning to study the dense matter inside neutron stars.
        </p>
      </Section>

      <Section title="Outside research">
        <p>
          In 2024, I led a team that was shortlisted in CERN&apos;s Beamline for Schools competition. In 2026, I organised a one-day symposium on AI, Science & Education.
        </p>
        <p>I also enjoy music, hiking and science communication.</p>
      </Section>
    </PageShell>
  );
}
