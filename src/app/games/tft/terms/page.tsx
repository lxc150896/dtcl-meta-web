import type { Metadata } from "next";
import Link from "next/link";
import TftShell, { A, EmailCard, Section, TFT } from "../_components/TftShell";

const PAGE_URL = `${TFT.siteUrl}${TFT.basePath}/terms`;
const OG_IMAGE = `${TFT.siteUrl}/images/tft-app/og.jpg`;
const TITLE = `${TFT.name} Terms of Service`;
const DESCRIPTION =
  "Terms of Service for Team Builder: Comps for TFT (TFT Meta Guide), the unofficial Teamfight Tactics companion app by HaniSoft.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: PAGE_URL, siteName: TFT.name, title: TITLE, description: DESCRIPTION, locale: "en_US", images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "TFT Meta Guide" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function TermsPage() {
  return (
    <TftShell
      active="terms"
      eyebrow="Legal"
      title="Terms of Service"
      intro={
        <>
          <p>
            These terms apply to the {TFT.name} mobile app, listed in app stores as Team Builder:
            Comps for TFT and developed by HaniSoft. By using the app you agree to them.
          </p>
          <p className="mt-2 text-sm text-slate-400">Last updated: {TFT.lastUpdated}</p>
        </>
      }
    >
      <Section id="service" title="1. The App">
        <p>
          The app is a reference guide for Teamfight Tactics players. It shows team comps, champions,
          items, traits, augments, leaderboards and public player profiles. It does not require an
          account.
        </p>
      </Section>
      <Section id="unofficial" title="2. Unofficial App">
        <p>
          The app is made independently for the player community. It is not endorsed by or affiliated
          with Riot Games. Teamfight Tactics, its images and related names belong to Riot Games, Inc.
        </p>
      </Section>
      <Section id="content" title="3. Guides and Statistics">
        <p>
          Comps, tier lists and statistics are for reference only. They may be incomplete or out of
          date after a patch, and we do not guarantee any result or rank in the game. Some content
          comes from third-party services and may change or become unavailable.
        </p>
      </Section>
      <Section id="subscriptions" title="4. Premium Subscriptions">
        <p>
          Premium is an optional auto-renewing subscription, monthly or yearly. It removes ads. The
          price is shown in the app before you buy.
        </p>
        <p>
          Payment is charged to your Google Play or App Store account. The subscription renews
          automatically unless you cancel at least 24 hours before the end of the current period.
          You can cancel at any time in your Google Play or App Store account settings, and Premium
          stays active until the end of the period you paid for. Uninstalling the app does not cancel
          a subscription.
        </p>
        <p>Refunds are handled by Google or Apple under their policies.</p>
      </Section>
      <Section id="ads" title="5. Advertising">
        <p>
          The free version shows third-party ads, and some features may ask you to watch an ad first.
          We are not responsible for the products or websites advertised.
        </p>
      </Section>
      <Section id="use" title="6. Acceptable Use">
        <p>
          Do not use the app to break the law, harass other players, disrupt our services or
          third-party services, or copy or resell the app. You are responsible for following Riot
          Games’ rules when you play.
        </p>
      </Section>
      <Section id="privacy" title="7. Privacy">
        <p>
          Our{" "}
          <Link href={`${TFT.basePath}/privacy`} className="text-yellow-300 underline underline-offset-4">
            Privacy Policy
          </Link>{" "}
          explains what data is collected and shared.
        </p>
      </Section>
      <Section id="liability" title="8. Warranty and Liability">
        <p>
          The app is provided “as is”, without warranties of any kind. To the extent permitted by
          law, we are not liable for indirect or consequential losses resulting from its use. Nothing
          in these terms limits consumer rights that cannot be excluded by law.
        </p>
      </Section>
      <Section id="stores" title="9. App Store and Google Play">
        <p>
          If you downloaded the app from the App Store, Apple’s{" "}
          <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Licensed Application End User License Agreement
          </A>{" "}
          also applies. Google Play’s terms apply to downloads from Google Play.
        </p>
      </Section>
      <Section id="changes" title="10. Changes">
        <p>
          We may update these terms. Changes will be posted on this page with a new date. Continuing
          to use the app means you accept the updated terms.
        </p>
      </Section>
      <Section id="contact" title="11. Contact">
        <EmailCard />
      </Section>
    </TftShell>
  );
}
