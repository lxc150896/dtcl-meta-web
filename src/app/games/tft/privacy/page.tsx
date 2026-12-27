import type { Metadata } from "next";
import TftShell, { A, EmailCard, JsonLd, Section, TFT } from "../_components/TftShell";

const PAGE_URL = `${TFT.siteUrl}${TFT.basePath}/privacy`;
const OG_IMAGE = `${TFT.siteUrl}/images/tft-app/og.jpg`;
const TITLE = `${TFT.name} Privacy Policy`;
const DESCRIPTION =
  "Privacy policy for Team Builder: Comps for TFT (TFT Meta Guide) by HaniSoft. What the app, its ads and its subscriptions collect and share, and the choices you have.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["TFT Meta Guide", "Team Builder: Comps for TFT", "TFT Meta Guide privacy policy"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: PAGE_URL, siteName: TFT.name, title: TITLE, description: DESCRIPTION, locale: "en_US", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "TFT Meta Guide" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const TOC = [
  { id: "summary", label: "Summary" },
  { id: "device", label: "Data Stored on Your Device" },
  { id: "advertising", label: "Advertising" },
  { id: "purchases", label: "Subscriptions" },
  { id: "network", label: "Game Data and Player Lookup" },
  { id: "sharing", label: "How Data Is Shared" },
  { id: "choices", label: "Your Choices" },
  { id: "deletion", label: "Data Retention and Deletion" },
  { id: "security", label: "Data Security" },
  { id: "children", label: "Children’s Privacy" },
  { id: "changes", label: "Changes to This Policy" },
  { id: "contact", label: "Contact Us" },
];

export default function PrivacyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    dateModified: TFT.lastUpdatedIso,
    about: { "@type": "MobileApplication", name: TFT.name },
    publisher: { "@type": "Organization", name: "HaniSoft", email: TFT.email },
  };

  return (
    <TftShell
      active="privacy"
      eyebrow="Legal"
      title="Privacy Policy"
      intro={
        <>
          <p>
            This policy covers the {TFT.name} mobile app, listed in app stores as Team Builder:
            Comps for TFT and developed by HaniSoft. It explains what data is collected when you use
            the app, why, and who receives it.
          </p>
          <p className="mt-2 text-sm text-slate-400">Last updated: {TFT.lastUpdated}</p>
        </>
      }
    >
      <JsonLd data={jsonLd} />

      <nav aria-label="Table of contents" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">On this page</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {TOC.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="text-slate-300 hover:text-yellow-300">
                <span className="mr-2 text-yellow-400">{String(i + 1).padStart(2, "0")}</span>
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="summary" icon="📋" title="Summary">
        <p>
          You do not need an account, and we do not ask for your name, email address or phone
          number. We do not sell your data.
        </p>
        <p>
          The app does include services from other companies that collect data from your device:
          Google AdMob for ads and RevenueCat for subscriptions. This includes device identifiers
          such as your advertising ID.
        </p>
      </Section>

      <Section id="device" icon="📱" title="Data Stored on Your Device">
        <p>
          Your saved team comps, saved players, language, settings and a copy of the game data are
          stored on your device. We do not receive them.
        </p>
      </Section>

      <Section id="advertising" icon="📢" title="Advertising">
        <p>The free version shows ads from Google AdMob. AdMob automatically collects and shares:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Device identifiers, such as the advertising ID and app set ID</li>
          <li>IP address, which can be used to estimate your general location</li>
          <li>Interactions with the app and ads, such as app launches, taps and video views</li>
          <li>Diagnostic information, such as crash logs and performance data</li>
        </ul>
        <p>
          Google uses this data for advertising, analytics and fraud prevention. Where the law
          requires it, the app asks for your consent before showing ads. See{" "}
          <A href="https://policies.google.com/technologies/partner-sites">how Google uses data</A>{" "}
          and <A href="https://policies.google.com/privacy">Google’s Privacy Policy</A>.
        </p>
      </Section>

      <Section id="purchases" icon="💎" title="Subscriptions">
        <p>
          Payments are processed by Google Play or the App Store. We never receive your card
          details. We use RevenueCat to check whether your Premium subscription is active.
          RevenueCat receives a random, anonymous app user ID, your purchase history for this app
          and basic device information. See the{" "}
          <A href="https://www.revenuecat.com/privacy">RevenueCat Privacy Policy</A>.
        </p>
      </Section>

      <Section id="network" icon="🔎" title="Game Data and Player Lookup">
        <p>
          The app downloads comps, champions, items and images from our servers. Leaderboards and
          player profiles come from a third-party service, DAK.GG.
        </p>
        <p>
          When you look up a player, the Riot ID and region you enter are sent to DAK.GG to return
          that player’s public match data. We do not keep a record of your searches. Using this
          feature is optional.
        </p>
        <p>As with any internet request, these servers can see your IP address.</p>
      </Section>

      <Section id="sharing" icon="🤝" title="How Data Is Shared">
        <p>
          Data is shared only with the services described above (Google AdMob, RevenueCat, DAK.GG
          and your app store), for the purposes described, or when the law requires it.
        </p>
      </Section>

      <Section id="choices" icon="⚙️" title="Your Choices">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Reset or delete your advertising ID on Android, or turn off tracking on iOS, in your
            device settings.
          </li>
          <li>Subscribe to Premium to use the app without ads.</li>
          <li>Avoid player lookup if you do not want to send a Riot ID to DAK.GG.</li>
        </ul>
      </Section>

      <Section id="deletion" icon="🗑️" title="Data Retention and Deletion">
        <p>
          Data on your device stays there until you delete it in the app, clear the app’s data or
          uninstall the app.
        </p>
        <p>
          Purchase records in RevenueCat are kept while they are needed to manage your subscription.
          To ask us to delete them, email us at{" "}
          <a href={`mailto:${TFT.email}?subject=${encodeURIComponent("Data deletion request")}`} className="text-yellow-300 underline underline-offset-4">
            {TFT.email}
          </a>{" "}
          with your store order number so we can find the record. Deleting it does not cancel your
          subscription, which you must do in Google Play or the App Store.
        </p>
        <p>
          Google and DAK.GG keep the data they receive under their own policies.
        </p>
      </Section>

      <Section id="security" icon="🔒" title="Data Security">
        <p>
          Data sent by the app is encrypted in transit using HTTPS/TLS. No method of transmission or
          storage is completely secure.
        </p>
      </Section>

      <Section id="children" icon="🧒" title="Children’s Privacy">
        <p>
          The app is not directed to children under 13, and we do not knowingly collect personal
          information from them. If you believe a child has provided us with personal information,
          please contact us and we will address it.
        </p>
      </Section>

      <Section id="changes" icon="📝" title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. Any changes will be posted on this
          page with an updated date.
        </p>
      </Section>

      <Section id="contact" icon="💌" title="Contact Us">
        <p>If you have any questions about this Privacy Policy, please contact HaniSoft at:</p>
        <EmailCard />
      </Section>
    </TftShell>
  );
}
