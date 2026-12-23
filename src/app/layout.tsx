import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import SiteHeader from "@/components/site-header";
import { A } from "@/components/ui";
import { siteConfig, whatsappLink } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "../fonts/ysabeau-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "1 1000",
  display: "swap",
});

const body = localFont({
  src: "../fonts/instrument-sans-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});

const arabic = localFont({
  src: "../fonts/reem-kufi-arabic-500-normal.woff2",
  variable: "--font-arabic",
  weight: "500",
  display: "swap",
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hikmasolutions.co.za";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hikma Solutions | Software, websites and security testing in Durban",
  description:
    "A Durban software studio. I build software, apps and websites, and I test their security by trying to break in, with your written permission.",
  icons: {
    icon: ["/favicon.ico", "/favicon-32x32.png", "/favicon-16x16.png"],
    apple: "/apple-touch-icon.png",
  },
  alternates: { canonical: "./" },
  openGraph: {
    title: "Hikma Solutions",
    description: "By day I build it. By night I break in.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hikma Solutions",
    description: "By day I build it. By night I break in.",
  },
};

export const viewport: Viewport = {
  themeColor: "#b3d0e2",
};

const footer: { title: string; links: [string, string][] }[] = [
  {
    title: "Software",
    links: [
      ["Custom software", "/services#software"],
      ["Mobile apps", "/services#mobile"],
      ["Websites", "/services#web"],
    ],
  },
  {
    title: "Security",
    links: [
      ["Security check", "/security#health-check"],
      ["Break-in test", "/security#pentest"],
      ["Fix and lock down", "/security#hardening"],
      ["Monthly check-up", "/security#watch"],
    ],
  },
  {
    title: "Research",
    links: [
      ["Security research", "/research"],
      ["Disclosure policy", "/responsible-disclosure"],
      ["security.txt", "/.well-known/security.txt"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Work", "/work"],
      ["About", "/about"],
      ["Redirect app", "https://redirect.hikmasolutions.co.za"],
      ["Privacy", "/privacy"],
    ],
  },
  {
    title: "Talk to me",
    links: [
      [`WhatsApp ${siteConfig.phone}`, whatsappLink("Hi Hikma, I'd like to talk about ")],
      [siteConfig.email, `mailto:${siteConfig.email}`],
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Durban",
      addressRegion: "KwaZulu-Natal",
      addressCountry: "ZA",
    },
    areaServed: "ZA",
    knowsAbout: [
      "Custom software development",
      "Mobile app development",
      "Web development",
      "Application security",
      "Security research",
    ],
  };

  return (
    <html lang="en-ZA" className={`${display.variable} ${body.variable} ${arabic.variable}`}>
      <body>
        {plausibleDomain ? (
          <Script defer data-domain={plausibleDomain} src="https://plausible.io/js/script.js" />
        ) : null}
        <Script
          id="hikma-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <footer className="footer" data-tone="night">
          <div className="wrap">
            <div className="footer__grid">
              {footer.map((group) => (
                <div key={group.title}>
                  <h2>{group.title}</h2>
                  <ul>
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <A href={href} className="">
                          {label}
                        </A>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="footer__name" aria-hidden="true">
              Hikma Solutions
            </p>
            <div className="footer__base">
              <p>
                © {new Date().getFullYear()} {siteConfig.legalName}
                {siteConfig.registrationNumber ? `, reg. no. ${siteConfig.registrationNumber}` : ""}. Registered in
                South Africa.
              </p>
              <p>I only test systems with the owner&rsquo;s written permission.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
