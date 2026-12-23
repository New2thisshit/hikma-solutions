import Image from "next/image";
import BreakIn from "@/components/break-in";
import Showcase from "@/components/showcase";
import Stage from "@/components/stage";
import { A, Closing, Section } from "@/components/ui";
import { buildOffers, securityOffers, whatsappLink, type Offer } from "@/lib/site";

const layers = [
  { name: "Screens", ask: "What people touch. Can a form or an upload be abused?" },
  { name: "Rules", ask: "Who may do what. Can one customer see another’s details?" },
  { name: "Data", ask: "What gets saved. Is it private, and is there a backup?" },
  { name: "Server", ask: "What holds it all. Is anything left open or out of date?" },
];

const promises = [
  {
    title: "The price is fixed before I start",
    copy: "Every price here is a starting point. You get a written quote, and that’s what you pay.",
  },
  {
    title: "Everything is in your name",
    copy: "Your domain, hosting and logins belong to you. If you ever leave, the next developer can carry on.",
  },
  {
    title: "You talk to the person doing the work",
    copy: "When you message Hikma, I answer. While I’m building, you get an update from me every week.",
  },
  {
    title: "I never test without your signature",
    copy: "We agree in writing what I can touch and when. What I find goes to you and nobody else.",
  },
];

function Prices({ offers, page }: { offers: Offer[]; page: string }) {
  return (
    <ul className="prices">
      {offers.map((o) => (
        <li key={o.slug}>
          <A className="" href={`${page}#${o.slug}`}>
            <span className="sub">{o.name}</span>
            <span className="price">{o.price}</span>
            <span className="soft">{o.timeline}</span>
          </A>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Stage
        day={
          <>
            <div className="hero">
              <h1 className="mega">
                <span>
                  <span>By day</span> <span>I build it.</span>
                </span>{" "}
                <span>
                  <span>By night</span> <span>I break in.</span>
                </span>
              </h1>
              <p className="lede">
                I make software, apps and websites. Then I attack them, with your written permission, before
                someone else tries.
              </p>
              <div className="actions">
                <A className="btn btn--red" href="/contact">
                  Start a project
                </A>
                <A className="btn btn--line" href="/security">
                  Test what you have
                </A>
              </div>
            </div>
            <p className="hero__note">
              A brass astrolabe, set to the sky over Durban right now. Turn it.
            </p>
          </>
        }
        night={
          <div className="apart__say">
            <h2 className="title">Then I take it apart.</h2>
            <p className="lede soft">
              Software is built in layers, and a break-in needs only one weak one. So I test all four.
            </p>
          </div>
        }
        layers={
          <ul className="layers">
            {layers.map((l) => (
              <li key={l.name}>
                <h3 className="sub">{l.name}</h3>
                <p>{l.ask}</p>
              </li>
            ))}
          </ul>
        }
      />

      <Section tone="night">
        <BreakIn />
      </Section>

      <Section tone="paper">
        <h2 className="title">Made here</h2>
        <Showcase />
        <p style={{ marginTop: "2rem" }}>
          <A className="btn btn--line" href="/work">
            See all the work
          </A>
        </p>
      </Section>

      <div className="halves">
        <section className="half" data-tone="day">
          <h2 className="head">What I build, and what it costs</h2>
          <Prices offers={buildOffers} page="/services" />
          <A className="btn btn--line" href="/services">
            Software and websites
          </A>
        </section>
        <section className="half" data-tone="night">
          <h2 className="head">How I test, and what it costs</h2>
          <Prices offers={securityOffers} page="/security" />
          <A className="btn btn--line" href="/security">
            Security testing
          </A>
        </section>
      </div>

      <Section tone="paper">
        <div className="cols">
          <h2 className="head stick">What you can hold me to</h2>
          <ul className="promises">
            {promises.map((p) => (
              <li key={p.title}>
                <h3 className="sub">{p.title}</h3>
                <p className="soft text">{p.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section className="name" data-tone="night">
        <Image className="name__art" src="/art/throne.webp" alt="The top of the brass astrolabe, engraved with the word hikma in Arabic" width={1500} height={1500} sizes="(min-width: 60rem) 50vw, 100vw" />
        <div className="name__text stack">
          <p className="name__arabic" lang="ar" dir="rtl">
            حكمة
          </p>
          <h2 className="head">Hikma means wisdom</h2>
          <p className="lede soft">
            Astronomers in Baghdad were building astrolabes over a thousand years ago. You could tell the time
            with one, find your direction, and read the stars. It was made in layers, and each one had to agree with
            the real sky.
          </p>
          <p className="lede soft">I try to make software the same way.</p>
          <p>
            <A href="/about">About the company</A>
          </p>
        </div>
      </section>

      <Closing title="Tell me what’s going wrong." lede="You don’t need a plan. A website link, a photo of the spreadsheet or a few lines is enough.">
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
