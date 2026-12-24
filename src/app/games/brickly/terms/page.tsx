import type { Metadata } from "next";
import BricklyShell, { BRICKLY, Section } from "../_components/BricklyShell";

export const metadata: Metadata = {
  title: "Brickly Terms of Service",
  description: "Terms of Service for Brickly, the offline construction calculator and contractor quote app.",
  alternates: { canonical: `${BRICKLY.siteUrl}${BRICKLY.basePath}/terms` },
  robots: { index: true, follow: true },
};

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-amber-300 underline underline-offset-4">{children}</a>
);

export default function Page() {
  return (
    <BricklyShell active="terms" title="Terms of Service" intro={<><p>These terms apply to the Brickly mobile app. By using Brickly you agree to them.</p><p className="mt-2 text-sm text-zinc-500">Last updated: {BRICKLY.lastUpdated}</p></>}>
      <Section id="service" title="1. The app">
        <p>Brickly helps you estimate construction materials and costs, organise projects and prepare quotes for your clients. It works on your device without an account.</p>
      </Section>
      <Section id="estimates" title="2. Estimates only">
        <p>All results, prices and quotes are <strong className="text-white">estimates</strong> based on common rules of thumb, the values you enter and regional default prices. They are not engineering, legal, tax or financial advice. Check quantities and prices with your suppliers, and have structural work designed and approved by a qualified engineer and the local authority.</p>
        <p>You are responsible for the quotes, prices and documents you create and send to your clients.</p>
      </Section>
      <Section id="data" title="3. Your data">
        <p>Your projects, prices, client details and branding stay on your device. You are responsible for keeping backups (Settings → Backup). We cannot recover data lost because the app was deleted or the device was lost or reset. See the <A href={`${BRICKLY.basePath}/privacy`}>Privacy Policy</A>.</p>
        <p>Only add client information you are allowed to use, and only upload logos, seals or signatures that you have the right to use.</p>
      </Section>
      <Section id="purchases" title="4. Purchases and subscriptions">
        <p>Brickly Pro is a one-time purchase. Pro Contractor is an auto-renewing subscription (monthly or yearly). Payment is charged to your App Store or Google Play account. A subscription renews automatically unless you cancel it at least 24 hours before the end of the current period, in your App Store or Google Play account settings. Any free trial ends when you buy a subscription, and an unused part of a trial is lost.</p>
        <p>Refunds are handled by Apple or Google under their policies. When a subscription ends, your data is not locked or deleted. Only the subscription features stop for new quotes.</p>
      </Section>
      <Section id="ads" title="5. Advertising">
        <p>The free version may show ads from third parties. Paid plans remove ads.</p>
      </Section>
      <Section id="use" title="6. Acceptable use">
        <p>Do not use Brickly to break the law, to deceive clients, or to reverse engineer, copy or resell the app.</p>
      </Section>
      <Section id="liability" title="7. Warranty and liability">
        <p>Brickly is provided “as is”, without warranties of any kind. To the extent permitted by law, we are not liable for indirect or consequential losses, including lost profits, material shortages or overruns, or construction defects resulting from use of the app. Nothing in these terms limits rights you have under consumer protection law that cannot be excluded.</p>
      </Section>
      <Section id="store" title="8. App Store and Google Play">
        <p>If you downloaded Brickly from the Apple App Store, Apple’s <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User License Agreement</A> also applies. Google Play’s terms apply to downloads from Google Play.</p>
      </Section>
      <Section id="changes" title="9. Changes">
        <p>We may update these terms. Changes will be posted on this page with a new date. Continuing to use the app means you accept the updated terms.</p>
      </Section>
      <Section id="contact" title="10. Contact">
        <p>Email <a href={`mailto:${BRICKLY.email}`} className="text-amber-300 underline underline-offset-4">{BRICKLY.email}</a>.</p>
      </Section>
    </BricklyShell>
  );
}
