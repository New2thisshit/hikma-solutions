import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { A, PageHead, Section } from "@/components/ui";
import { caseStudies } from "@/lib/research";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} | Security research | Hikma Solutions`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const facts = [
    { label: "Type", value: study.kind },
    { label: "Target", value: study.target },
    { label: "Vulnerability class", value: study.vulnClass },
    { label: "Severity", value: study.severity },
    { label: "Outcome", value: study.outcome },
    { label: "Disclosure", value: study.disclosure },
    { label: "Date", value: study.date },
  ];

  return (
    <>
      <PageHead tone="night" title={<span className="head">{study.title}</span>} lede={study.summary} />
      <Section tone="paper">
        <div className="cols">
          <dl className="facts facts--tight stick">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="legal">
            {study.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="sub">{section.heading}</h2>
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.code ? (
                  <pre tabIndex={0}>
                    <code>{section.code}</code>
                  </pre>
                ) : null}
              </section>
            ))}
            <h2 className="sub">What I learned</h2>
            {study.learned.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p style={{ marginTop: "3rem" }}>
              <A href="/research#portfolio">Back to the research portfolio</A>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
