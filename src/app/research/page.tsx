import type { Metadata } from "next";
import { A, Closing, PageHead, Section } from "@/components/ui";
import { caseStudies, caseStudyFields, focusAreas, methodology, researchStatus } from "@/lib/research";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security research | Hikma Solutions",
  description:
    "Hikma Solutions’ authorised security research: bug bounty work, application security, business-logic flaws, code review and AI-assisted research. Methodology, honest track record and disclosure policy.",
  openGraph: {
    title: "Security research | Hikma Solutions",
    description:
      "Authorised, coordinated security research from a Durban software studio, with an honest track record.",
  },
};

const aiRules = [
  "AI suggests where to look. It doesn’t decide what’s a finding.",
  "Every lead is reproduced by hand before it goes in a report.",
  "I review anything an AI tool would send to a target before it’s sent.",
  "Program data, client code and personal data only go into AI tools when the program’s rules and the client’s agreement allow it.",
  "Reports are checked line by line. If I can’t explain a step, it comes out.",
];

export default function ResearchPage() {
  return (
    <>
      <PageHead
        tone="night"
        title="Security research"
        lede="Alongside building software, I do authorised security research: finding flaws in systems I have permission to test, and reporting them privately so they get fixed. It’s a young practice, and this page says exactly where it stands."
      >
        <nav className="jump" aria-label="On this page">
          <a href="#status">Track record</a>
          <a href="#focus">What I look for</a>
          <a href="#method">Method</a>
          <a href="#ai">Use of AI</a>
          <a href="#portfolio">Portfolio</a>
        </nav>
      </PageHead>

      <Section tone="paper" id="status">
        <div className="cols">
          <div className="stack stick">
            <h2 className="head">Where things stand</h2>
            <p className="lede soft">I&rsquo;d rather show an honest early record than a vague impressive one.</p>
          </div>
          <dl className="facts">
            <div>
              <dt>Started</dt>
              <dd>{researchStatus.started}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>{researchStatus.platforms.join(" and ")}</dd>
            </div>
            <div>
              <dt>Results so far</dt>
              <dd>{researchStatus.summary}</dd>
            </div>
            <div>
              <dt>Not yet</dt>
              <dd>
                <ul>
                  {researchStatus.notYet.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="day" id="focus">
        <h2 className="head">What I look for</h2>
        <div className="trio">
          {focusAreas.map((f) => (
            <div key={f.title}>
              <h3 className="sub">{f.title}</h3>
              <p>{f.copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" id="method">
        <div className="cols">
          <div className="stack stick">
            <h2 className="head">How I investigate</h2>
            <p className="lede soft">The same steps for every target, from the first look to the final retest.</p>
          </div>
          <ol className="steps">
            {methodology.map((m) => (
              <li key={m.title}>
                <h3 className="sub">{m.title}</h3>
                <p>{m.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="night" id="ai">
        <div className="cols">
          <div className="stack">
            <h2 className="head">How I use AI</h2>
            <p className="lede soft">
              AI tools help me read more code and spot patterns faster. They don&rsquo;t replace checking things
              by hand, and they don&rsquo;t get to break the rules a program sets.
            </p>
          </div>
          <ul className="ticks">
            {aiRules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper" id="portfolio">
        <div className="cols">
          <h2 className="head">Research portfolio</h2>
          <p className="lede soft">
            Reviews of systems I own, written up after any issue was fixed. Each one says what was checked, what
            was found, and what wasn&rsquo;t tested.
          </p>
        </div>
        <ul className="cases">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <A className="" href={`/research/case-studies/${c.slug}`}>
                <h3 className="sub">{c.title}</h3>
                <span>{c.summary}</span>
                <strong>
                  {c.severity.split(" (")[0].replace(/\.$/, "")}. {c.outcome.replace(/\.$/, "")}.
                </strong>
              </A>
            </li>
          ))}
        </ul>
        <div className="cols" style={{ marginTop: "clamp(3rem, 6vw, 6rem)" }}>
          <h3 className="sub">No bug bounty write-ups yet</h3>
          <p className="soft text">
            My bug bounty reports so far were duplicates, and those usually can&rsquo;t be written up: the issue
            belongs to the researcher who found it first, and the program controls disclosure. Bug bounty case
            studies will appear here once a program allows one to be published.
          </p>
        </div>
        <div className="cols" style={{ marginTop: "clamp(3rem, 6vw, 6rem)" }}>
          <div className="stack">
            <h3 className="sub">How each case study is written</h3>
            <p className="soft text">
              Every write-up uses the same structure, so it&rsquo;s easy to check and compare. Anything a program
              hasn&rsquo;t cleared for publication is left out or anonymised.
            </p>
          </div>
          <dl className="facts">
            {caseStudyFields.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="night">
        <div className="cols">
          <h2 className="head">Rules I work by</h2>
          <div className="stack">
            <p className="lede">
              Authorised testing only, private reporting, and no public details of unfixed issues. The full policy
              covers data handling and program rules.
            </p>
            <A className="btn btn--line" href="/responsible-disclosure">
              Read the disclosure policy
            </A>
            <p className="soft">
              Found a security problem in something I built? Email{" "}
              <A href={`mailto:${siteConfig.email}`}>{siteConfig.email}</A>.
            </p>
          </div>
        </div>
      </Section>

      <Closing
        title="Want your own system tested?"
        lede={<>Research is separate from client work. If you want me to test your website, app or game, that&rsquo;s a paid engagement with a signed scope.</>}
      >
        <A className="btn btn--red" href="/security">
          See security testing
        </A>
      </Closing>
    </>
  );
}
