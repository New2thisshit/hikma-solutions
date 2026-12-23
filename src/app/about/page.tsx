import type { Metadata } from "next";
import Image from "next/image";
import { A, Closing, PageHead, Section } from "@/components/ui";
import { researchStatus } from "@/lib/research";
import { redirectApp, siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Hikma Solutions",
  description:
    "Hikma Solutions is a small Durban studio that builds websites and business tools for South African businesses, and tests them for security.",
};

const principles = [
  "We start with your problem, not with which technology to use.",
  "I build something small that works first, then we grow it.",
  "You get an update from me every week.",
  "Your domain, hosting and logins are in your name. If you ever leave, the next developer can carry on.",
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="A small software studio in Durban"
        lede="I build custom software, mobile apps and websites, test them for security, and do independent security research. When you message Hikma, the person who answers is the person who does the work."
      />

      <section className="name" data-tone="night">
        <Image
          className="name__art"
          src="/art/detail.webp"
          alt="Close-up of a brass astrolabe, engraved for Durban at 29.86 degrees south"
          width={1500}
          height={1500}
          sizes="(min-width: 60rem) 50vw, 100vw"
        />
        <div className="name__text stack">
          <h2 className="head">Hikma is Arabic for wisdom</h2>
          <p className="lede soft">
            To me that means building what you actually need, not the biggest thing I can sell you.
          </p>
          <h2 className="head" style={{ marginTop: "3rem" }}>
            Why an astrolabe?
          </h2>
          <p className="lede soft">
            It was the pocket computer of its day: brass layers on one pin, each with its own job. The one on
            this site is engraved for Durban&rsquo;s latitude, and its pointers mark real southern stars.
          </p>
          <p className="lede soft">
            Good software is made the same way. You can take it apart, check each layer, and trust it when it
            goes back together.
          </p>
        </div>
      </section>

      <Section tone="paper">
        <div className="cols">
          <h2 className="head stick">How I work</h2>
          <ul className="promises">
            {principles.map((p) => (
              <li key={p} className="sub">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="day">
        <div className="cols">
          <div className="stack">
            <h2 className="head">What you can check</h2>
            <p className="lede">
              No testimonials or big claims here. Just things you can open and look at yourself.
            </p>
          </div>
          <ul className="ticks">
            <li>
              <A href={redirectApp.links[0].href}>Redirect</A>, my own Android app, live on Google Play
            </li>
            <li>
              <A href="https://www.saradioandpodcasts.co.za">SA Radio and Podcasts</A>, a live site streaming 94
              South African stations
            </li>
            <li>
              A fleet inspection app in development for a health NGO. <A href="/work#fleet-demo">Try the demo</A>
            </li>
            <li>
              Bug bounty research on {researchStatus.platforms.join(" and ")} since {researchStatus.started}, with
              an <A href="/research#status">honest track record</A>
            </li>
          </ul>
        </div>
      </Section>

      <Section tone="paper">
        <div className="cols">
          <h2 className="head stick">Who I work with</h2>
          <ul className="ticks">
            <li>Panel beaters, accountants, clinics and other local businesses</li>
            <li>Teams running their day on spreadsheets and WhatsApp groups</li>
            <li>People with an app or game idea who need help making it real</li>
            <li>Anyone holding customer data who wants to know it&rsquo;s safe</li>
          </ul>
        </div>
      </Section>

      <Section tone="night">
        <div className="cols">
          <h2 className="head stick">Company details</h2>
          <dl className="facts">
            <div>
              <dt>Registered name</dt>
              <dd>{siteConfig.legalName}</dd>
            </div>
            <div>
              <dt>Registration</dt>
              <dd>
                Private company registered with the CIPC in South Africa, {siteConfig.registeredYear}
                {siteConfig.registrationNumber ? `. Reg. no. ${siteConfig.registrationNumber}` : ""}
              </dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{siteConfig.location}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <A href={`mailto:${siteConfig.email}`}>{siteConfig.email}</A>
                <br />
                WhatsApp {siteConfig.phone}
              </dd>
            </div>
            <div>
              <dt>Security contact</dt>
              <dd>
                See the <A href="/responsible-disclosure">disclosure policy</A>
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Closing title="Tell me what’s going wrong." lede="You don’t need a plan.">
        <A className="btn btn--red" href={whatsappLink("Hi Hikma, here’s what’s going on: ")}>
          WhatsApp me
        </A>
        <A className="btn btn--line" href="/contact">
          Use the form
        </A>
      </Closing>
    </>
  );
}
