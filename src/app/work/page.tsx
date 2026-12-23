import type { Metadata } from "next";
import FleetDemo from "@/components/fleet-demo";
import Showcase from "@/components/showcase";
import { A, Closing, PageHead, Section } from "@/components/ui";
import { whatsappLink, work } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work | Hikma Solutions",
  description:
    "Apps and websites built by Hikma Solutions: Redirect on Google Play, the Beat Bus game, SA Radio and Podcasts, a fleet inspection app and more. Try them live.",
};

export default function WorkPage() {
  const fleet = work.find((w) => w.slug === "fleet")!;

  return (
    <>
      <PageHead
        title={<>Go on, click around.</>}
        lede="Live apps and sites you can open, a game on its way to Google Play, and a demo you can try right here. Demos are marked as demos."
      />
      <Section tone="paper">
        <h2 className="head">Apps, games and websites</h2>
        <Showcase all />
      </Section>

      <Section tone="day" id="fleet-demo">
        <div className="cols">
          <div>
            <p className="show__kind">{fleet.kind}</p>
            <h2 className="head">{fleet.title}</h2>
          </div>
          <div className="stack" style={{ alignSelf: "end" }}>
            <p className="text">
              I&rsquo;m building this for a health NGO with vehicles across a province. The real app is private,
              so here&rsquo;s a small working version.
            </p>
            <p className="text">
              Pick a vehicle, do the checks on the driver&rsquo;s phone, and watch the supervisor&rsquo;s screen
              update. Leave a check unticked to see what happens when something&rsquo;s wrong.
            </p>
          </div>
        </div>
        <FleetDemo />
      </Section>

      <Closing title="Want something like this?">
        <A className="btn btn--red" href={whatsappLink("Hi Hikma, I saw your work. I'd like something like: ")}>
          WhatsApp me
        </A>
        <A className="btn btn--line" href="/services">
          See prices
        </A>
      </Closing>
    </>
  );
}
