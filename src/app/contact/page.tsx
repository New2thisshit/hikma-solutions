import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { A, PageHead, Section } from "@/components/ui";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Hikma Solutions",
  description:
    "WhatsApp or email Hikma Solutions in Durban about software, an app, a website or a security check.",
};

const next = [
  { title: "I read it properly", copy: "And look at your site or app first, if you have one." },
  { title: "I tell you what I’d do", copy: "The first step, and roughly what it costs." },
  { title: "We put it in writing", copy: "For security work, that includes your signed OK to test." },
];

export default function ContactPage() {
  return (
    <>
      <PageHead
        title="Talk to me"
        lede={
          <>
            WhatsApp is quickest. Send a website link, a photo of the spreadsheet, or just a few lines about
            what&rsquo;s going wrong.
          </>
        }
      >
        <div className="actions">
          <A className="btn btn--red" href={whatsappLink("Hi Hikma, here’s what I need help with: ")}>
            WhatsApp {siteConfig.phone}
          </A>
          <A className="btn btn--line" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </A>
        </div>
      </PageHead>

      <Section tone="paper">
        <div className="cols">
          <div className="stack">
            <h2 className="head">What happens next</h2>
            <ol className="steps" style={{ marginTop: "2rem" }}>
              {next.map((n) => (
                <li key={n.title}>
                  <h3 className="sub">{n.title}</h3>
                  <p>{n.copy}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="head" style={{ marginBottom: "2rem" }}>
              Prefer a form?
            </h2>
            <ContactForm />
          </div>
        </div>
      </Section>

      <Section tone="day">
        <div className="cols">
          <div className="stack">
            <h2 className="sub">Where I am</h2>
            <p className="text">
              Durban. I work with businesses all over South Africa online, and can meet in person around KZN.
            </p>
          </div>
          <div className="stack">
            <h2 className="sub">Found a security issue?</h2>
            <p className="text">
              If you&rsquo;ve found a vulnerability in this site or the Redirect app, please follow the{" "}
              <A href="/responsible-disclosure#report-to-us">disclosure policy</A>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
