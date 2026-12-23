import type { Metadata } from "next";
import BreakIn from "@/components/break-in";
import OfferDetail from "@/components/offer-detail";
import SampleReport from "@/components/sample-report";
import { A, Closing, PageHead, Section } from "@/components/ui";
import { securityOffers, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security testing for apps, games and websites | Hikma Solutions",
  description:
    "Security checks, pen tests, fixes and monthly check-ups for apps, games and websites, explained in plain English. Based in Durban.",
  openGraph: {
    title: "Security testing for apps, games and websites | Hikma Solutions",
    description: "I try to break in, so a stranger can’t.",
  },
};

const reasons = [
  {
    title: "It’s usually not personal",
    copy: "Bots scan millions of websites a day, looking for old plugins and weak passwords. They don’t care how big you are. If your site has a gap, they find it.",
  },
  {
    title: "Scammers can pretend to be you",
    copy: "If your email isn’t set up properly, anyone can send an email that looks like it came from you, asking your clients to pay into a new bank account.",
  },
  {
    title: "The law expects you to try",
    copy: "POPIA says businesses must take reasonable steps to protect personal information. My report gives you a dated record of what was checked and what was fixed.",
  },
];

const rules = [
  "I only test what you own, after you say yes in writing.",
  "We agree when I test, and you can reach me the whole time.",
  "What I find goes to you and nobody else.",
  "Happy to sign your NDA. You get a one-page testing agreement before anything starts.",
  "I delete any of your data I collected once the job’s done. You keep the report.",
];

const faqs = [
  {
    q: "Which one do I need?",
    a: "If your site is mostly information and a contact form, start with a security check. If customers log in, pay, or upload things, you need a break-in test."
  },
  {
    q: "Will you break my website?",
    a: "Very unlikely. A security check only looks from the outside, the way any visitor would. A break-in test is planned with you and done at agreed times, and I avoid anything that could damage your data. Where I can, I test a copy of your site. Before we start, I’ll check you have a recent backup.",
  },
  {
    q: "Can you check a site you didn’t build?",
    a: "Yes. You just need to own it, or have written permission from whoever does.",
  },
  {
    q: "Does this make us POPIA compliant?",
    a: "Not on its own. I cover the technical side, like passwords, updates and backups. For the legal side, speak to your information officer or a lawyer.",
  },
  {
    q: "What do you need from me?",
    a: "Your website address and a contact person. For a break-in test, I’ll also need test logins and a signed letter saying what I’m allowed to test.",
  },
];

const steps = [
  { title: "We agree in writing", copy: "What I can test, what I can’t, and when." },
  { title: "I test", copy: "Tools first, then by hand where it counts." },
  { title: "You get the report", copy: "Plain English, worst problem first." },
  { title: "It gets fixed", copy: "By your developer, or by me." },
  { title: "I check again", copy: "To make sure each fix actually works." },
];

export default function SecurityPage() {
  const ask = whatsappLink("Hi Hikma, I’d like to talk about security for: ");

  return (
    <>
      <PageHead
        tone="night"
        art="/art/night.webp"
        title={<>I try to break in, so a stranger can&rsquo;t.</>}
        lede="Your app, your game or your website. With your written OK, I test it the way a hacker would. Then I show you what I found and how to fix it, in plain English."
      >
        <div className="actions">
          <A className="btn btn--red" href={ask}>
            Get a security check
          </A>
          <A className="btn btn--line" href="#sample">
            See an example report
          </A>
        </div>
      </PageHead>

      <Section tone="night">
        <BreakIn />
      </Section>

      <Section tone="paper">
        {securityOffers.map((offer) => (
          <OfferDetail key={offer.slug} offer={offer} />
        ))}
      </Section>

      <Section tone="day">
        <h2 className="head" style={{ maxWidth: "14em" }}>
          &ldquo;Why would anyone hack a small business?&rdquo;
        </h2>
        <div className="trio">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3 className="sub">{r.title}</h3>
              <p>{r.copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="night" id="sample">
        <div className="cols">
          <div className="stack stick">
            <h2 className="head">What you get at the end</h2>
            <p className="lede soft">
              A short list. Each problem says why it matters and how to fix it, worst first. Your developer gets
              the technical proof in a separate section.
            </p>
            <p className="soft">This one is for a made-up dental practice. Tap a problem to open it.</p>
          </div>
          <SampleReport />
        </div>
      </Section>

      <Section tone="paper">
        <div className="cols">
          <h2 className="head stick">How a test goes</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3 className="sub">{s.title}</h3>
                <p>{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="day">
        <div className="cols">
          <div className="stack">
            <h2 className="head">My rules</h2>
            <p className="lede">
              You&rsquo;re letting a stranger try to break into your business. You should know exactly how I work.
            </p>
            <p className="soft text">
              I also do bug bounty research on HackerOne and YesWeHack, where companies invite people to find
              holes in their apps. <A href="/research">See how I research</A>
            </p>
          </div>
          <ul className="ticks">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper">
        <div className="cols">
          <h2 className="head stick">Things people ask me</h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} className="fold">
                <summary>
                  <span className="sub">{f.q}</span>
                </summary>
                <p className="fold__in">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Closing
        title="Not sure where you stand?"
        lede={<>Send me your website address or a link to your app. I&rsquo;ll tell you what I&rsquo;d look at and when I can start.</>}
      >
        <A className="btn btn--red" href={ask}>
          Get a security check
        </A>
      </Closing>
    </>
  );
}
