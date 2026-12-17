import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { DefList } from "@/components/about/DefList";
import { EntryCard, EntryList } from "@/components/entry-card";
import { Hero } from "@/components/home/hero";
import { MathBackdrop } from "@/components/home/event-backdrop";
import { Section } from "@/components/page-shell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/profile.jpg`,
    description: siteConfig.description,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Science Education and Research Mohali",
    },
    knowsAbout: ["High energy physics", "Machine learning"],
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  },
};

type Work = Omit<ComponentProps<typeof EntryCard>, "children"> & { body: string };

const work: Work[] = [
  {
    title: "JetGraph AD - Anomaly Detection using Autoencoders and Graph Neural Networks",
    status: "active",
    github: "https://github.com/tiwarisomesh/jetgraph-ad",
    tags: ["Unsupervised learning", "Beyond the Standard Model"],
    body: "Unsupervised architectures for finding rare beyond-Standard-Model event signatures. Writeup coming soon.",
  },
  {
    title: "Mixture of Experts Graph Transformer for Tau Identification",
    tags: ["Transformers", "Mixture of experts", "PyTorch"],
    status: "active" as const,
    body: "Writeup and code coming soon.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <Hero>
        <MathBackdrop />
      </Hero>

      <div className="wrap grid gap-16 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-20">
        <div className="space-y-16 gap-4">
          <Section title="Selected work" wide>
            <EntryList>
            <div className="grid gap-4">
              {work.map(({ body, ...props }) => (
                <EntryCard key={props.title} {...props}>
                  {body}
                </EntryCard>
              ))}
            </div>   
            </EntryList>
          </Section>
        </div>

        <aside className="space-y-12 lg:sticky lg:top-24 lg:self-start">
          <Section title="My Interests" wide>
            <DefList
              items={[
                ["Research", "hep-th, hep-ex, hep-ph, physics.data-an, cs.LG, astro-ph.CO"],
                ["Technology", "FOSS, Embedded Systems, Computer Vision, HPC"],
                ["Hobbies", "Music, Hiking, Science Communication"],
              ]}
            />
          </Section>
        </aside>
      </div>
    </>
  );
}