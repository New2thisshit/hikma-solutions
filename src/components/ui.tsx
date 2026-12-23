import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type Tone = "day" | "paper" | "night";

const isExternal = (href: string) => /^https?:/.test(href);

/** One anchor for the whole site: internal routes, pages elsewhere and mail. */
export function A({ href, className = "link", children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  if (href.startsWith("/") && !href.startsWith("/.")) {
    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }
  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

export function Section({ tone = "paper", id, children }: { tone?: Tone; id?: string; children: ReactNode }) {
  return (
    <section className="section" data-tone={tone} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function PageHead({
  tone = "day",
  title,
  lede,
  art,
  children,
}: {
  tone?: Tone;
  title: ReactNode;
  lede: ReactNode;
  art?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`pagehead ${art ? "pagehead--art" : ""}`} data-tone={tone}>
      {art ? <Image className="pagehead__art" src={art} alt="" width={1500} height={1500} sizes="78vw" priority /> : null}
      <div className="wrap">
        <h1 className="title">{title}</h1>
        <p className="lede">{lede}</p>
        {children}
      </div>
    </section>
  );
}

export function Closing({ title, lede, children }: { title: ReactNode; lede?: ReactNode; children: ReactNode }) {
  return (
    <section className="section closing" data-tone="day">
      <div className="wrap">
        <h2 className="title">{title}</h2>
        {lede ? <p className="lede">{lede}</p> : null}
        <div className="actions">{children}</div>
      </div>
    </section>
  );
}
