import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Beat Bus privacy policy | Hikma Solutions",
  description: "What happens to your information when you play Beat Bus on Android.",
};

const support = "support@hikmasolutions.co.za";

export default function BeatBusPrivacyPage() {
  return (
    <>
      <section className="band-dark page-hero">
        <div className="wrap">
          <h1 className="display h1">Beat Bus privacy policy</h1>
          <p className="lede muted" style={{ marginTop: "1.5rem" }}>
            Your game stays on your phone. The ads come from Google, and Google
            collects what it needs to show them.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap legal">
          <p>Last updated: 22 December 2026</p>
          <p>
            Beat Bus is a mobile game made by {siteConfig.legalName}, {siteConfig.location}.
            This page explains what happens to information when you play it.
          </p>

          <h2 className="h3">What the game itself keeps</h2>
          <p>
            Your level, coins, settings and items are saved on your phone. We do not
            run a server for the game, there are no accounts, and we never receive this
            information. If backup is turned on in Android, Google may keep a copy with
            your Google account so you can restore it on a new phone.
          </p>

          <h2 className="h3">Ads</h2>
          <p>
            Beat Bus shows ads from Google AdMob. To show, measure and protect ads,
            Google&rsquo;s software collects:
          </p>
          <ul>
            <li>your approximate location, worked out from your internet address</li>
            <li>how you interact with the app and its ads, such as opening the app or tapping an ad</li>
            <li>diagnostic information, such as app speed and errors</li>
            <li>device identifiers, such as the Android advertising ID</li>
          </ul>
          <p>
            Google and its advertising partners use this for advertising, analytics and
            fraud prevention. It is encrypted while it is sent. Read{" "}
            <a className="text-link" href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from apps that use its services
            </a>.
          </p>

          <h2 className="h3">Your choices</h2>
          <ul>
            <li>
              Where the law asks for it, the game asks for your consent before it shows
              personalised ads. You can change your answer in Settings, under Ad privacy
              choices.
            </li>
            <li>
              You can reset or delete your advertising ID in your phone&rsquo;s settings,
              under Google, then Ads.
            </li>
            <li>
              You can buy the option that removes the ads between levels. Videos you
              choose to watch for a reward still use AdMob.
            </li>
          </ul>

          <h2 className="h3">Purchases</h2>
          <p>
            Google Play handles every payment. We never see your card or bank details.
            The game only learns which items you bought so that it can give them to you.
          </p>

          <h2 className="h3">Notifications</h2>
          <p>
            If you say yes to the daily gift reminder, your phone creates it by itself.
            Nothing is sent to us, and you can turn it off in Settings.
          </p>

          <h2 className="h3">Children</h2>
          <p>
            Beat Bus is meant for people aged 13 and over. We do not knowingly collect
            information from younger children. If you think a child has given us
            information, write to{" "}
            <a className="text-link" href={`mailto:${support}`}>{support}</a>.
          </p>

          <h2 className="h3">Deleting your information</h2>
          <p>
            Uninstalling the game removes everything it saved on your phone. To ask Google
            about information collected for ads, use{" "}
            <a className="text-link" href="https://myaccount.google.com/data-and-privacy">
              your Google account&rsquo;s privacy page
            </a>.
          </p>

          <h2 className="h3">Changes and contact</h2>
          <p>
            If this policy changes, the new version appears on this page with a new date.
            Questions? Write to{" "}
            <a className="text-link" href={`mailto:${support}`}>{support}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
