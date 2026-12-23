import Image from "next/image";
import type { ReactNode } from "react";
import { beatBus, redirectApp, work, type WorkLink } from "@/lib/site";
import { A } from "./ui";

type Shot = { src: string; alt: string };

function Show({
  tone,
  kind,
  title,
  copy,
  links,
  wide = false,
  children,
}: {
  tone: string;
  kind: string;
  title: string;
  copy: string;
  links?: WorkLink[];
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <article className={`show show--${tone} ${wide ? "show--wide" : ""}`}>
      <div className="show__text">
        <p className="show__kind">{kind}</p>
        <h3 className="head">{title}</h3>
        <p className="text">{copy}</p>
        {links?.length ? (
          <p className="show__links">
            {links.map((l) => (
              <A key={l.href} href={l.href}>
                {l.label}
              </A>
            ))}
          </p>
        ) : null}
      </div>
      {children}
    </article>
  );
}

const Phones = ({ shots, width, height }: { shots: Shot[]; width: number; height: number }) => (
  <div className="phones">
    {shots.map((s) => (
      <Image key={s.src} src={s.src} alt={s.alt} width={width} height={height} sizes="(min-width: 56rem) 16vw, 30vw" />
    ))}
  </div>
);

const Screen = ({ src, alt, sizes }: Shot & { sizes: string }) => (
  <div className="show__shot">
    <Image src={src} alt={alt} width={1200} height={550} sizes={sizes} />
  </div>
);

/** `all` adds the smaller client and demo sites below the three headliners. */
export default function Showcase({ all = false }: { all?: boolean }) {
  const find = (slug: string) => work.find((w) => w.slug === slug)!;
  const radio = find("sa-radio");
  const [home, breathe, redirect] = redirectApp.screens;

  return (
    <div className="work">
      <Show
        tone="green"
        kind="My own app, live on Google Play"
        title={redirectApp.title}
        copy={`${redirectApp.tagline} ${redirectApp.copy.replace("My own Android app. ", "")}`}
        links={redirectApp.links}
      >
        <Phones shots={[home, breathe, redirect]} width={420} height={933} />
      </Show>
      <Show tone="violet" kind="My own game, coming to Google Play" title={beatBus.title} copy={beatBus.copy}>
        <Phones shots={[beatBus.screens[2], beatBus.screens[1], beatBus.screens[0]]} width={520} height={1040} />
      </Show>
      <Show tone="black" kind="Live website" title={radio.title} copy={radio.copy} links={radio.links} wide>
        <Screen src={radio.image!} alt={radio.imageAlt!} sizes="(min-width: 56rem) 60vw, 100vw" />
      </Show>
      {all
        ? [find("odes"), find("precision")].map((item) => (
            <Show key={item.slug} tone="sky" kind={item.kind} title={item.title} copy={item.copy} links={item.links}>
              <Screen src={item.image!} alt={item.imageAlt!} sizes="(min-width: 56rem) 48vw, 100vw" />
            </Show>
          ))
        : null}
    </div>
  );
}
