"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LogoMark from "./logo-mark";

const links = [
  { href: "/services", label: "Software" },
  { href: "/security", label: "Security" },
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
];

/**
 * Takes its light from whichever section is behind it, slips away on the way
 * down the page and comes back on the way up.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [tone, setTone] = useState("day");
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const sections = document.querySelectorAll<HTMLElement>("main [data-tone], footer[data-tone]");
      let current: HTMLElement | undefined;
      for (const s of sections) {
        const box = s.getBoundingClientRect();
        if (box.top <= 40 && box.bottom > 40) current = s;
      }
      if (current) setTone(current.dataset.tone!);
      setSolid(y > window.innerHeight * 0.6);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const close = () => menu.current?.close();
  const brand = (
    <Link href="/" className="brand" onClick={close}>
      <LogoMark />
      Hikma Solutions
    </Link>
  );
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <header className="header" data-tone={tone} data-hidden={hidden} data-solid={solid}>
        <div className="wrap header__bar">
          {brand}
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
            <Link className="btn btn--line" href="/contact">
              Contact
            </Link>
          </nav>
          <button type="button" className="btn btn--line menu-btn" onClick={() => menu.current?.showModal()}>
            Menu
          </button>
        </div>
      </header>
      <dialog ref={menu} className="menu" data-tone="day" aria-label="Menu">
        <div className="wrap menu__in">
          <div className="header__bar">
            {brand}
            <button type="button" className="btn btn--line menu-btn" onClick={close}>
              Close
            </button>
          </div>
          <nav aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)} onClick={close}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link className="btn btn--red" href="/contact" onClick={close}>
            Contact
          </Link>
        </div>
      </dialog>
    </>
  );
}
