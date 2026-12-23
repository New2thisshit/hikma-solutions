import type { Metadata } from "next";
import OfferDetail from "@/components/offer-detail";
import { A, PageHead, Section } from "@/components/ui";
import { buildOffers, serviceGroups, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Software, mobile apps and websites | Hikma Solutions",
  description:
    "Custom software, Android and cross-platform mobile apps, and websites for South African businesses. Built and security-tested by Hikma Solutions in Durban.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHead
        art="/art/day.webp"
        title="Software, apps and websites"
        lede="I build systems that replace spreadsheets, apps people actually open, and websites that bring in work. Every price is a starting point, and you get a fixed quote before I start."
      >
        <nav className="jump" aria-label="Services on this page">
          {serviceGroups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`}>
              {g.title}
            </a>
          ))}
        </nav>
      </PageHead>

      {serviceGroups.map((group, i) => (
        <Section key={group.slug} id={group.slug} tone={i % 2 ? "day" : "paper"}>
          <div className="cols" style={{ paddingBottom: "clamp(2.5rem, 5vw, 5rem)" }}>
            <h2 className="title">{group.title}</h2>
            <div className="stack" style={{ alignSelf: "end" }}>
              <p className="lede">{group.intro}</p>
              <p>
                <A href={group.proof.href}>{group.proof.label}</A>
              </p>
            </div>
          </div>
          {group.offers.map((slug) => (
            <OfferDetail key={slug} as="h3" offer={buildOffers.find((o) => o.slug === slug)!} />
          ))}
        </Section>
      ))}

      <Section tone="night">
        <div className="cols">
          <h2 className="title">Every build gets attacked once. By me.</h2>
          <div className="stack" style={{ alignSelf: "end" }}>
            <p className="lede">
              Before anything goes live, I test it like an attacker would. Two-step login, backups and security
              settings are part of the build. You don&rsquo;t pay extra for the basics.
            </p>
            <p className="soft">Need security work on something you already have?</p>
            <div className="actions">
              <A className="btn btn--red" href="/security">
                Security testing
              </A>
              <A className="btn btn--line" href={whatsappLink("Hi Hikma, which service is right for me? ")}>
                Not sure? Ask me
              </A>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
