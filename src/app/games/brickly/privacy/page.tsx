import type { Metadata } from "next";
import BricklyShell, { BRICKLY, Section } from "../_components/BricklyShell";

const URL = `${BRICKLY.siteUrl}${BRICKLY.basePath}/privacy`;
export const metadata: Metadata = {
  title: "Brickly Privacy Policy",
  description: "Brickly works offline. Your projects, prices, client details, logo and quotes stay on your device. Learn how ads and purchases are handled.",
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-amber-300 underline underline-offset-4">{children}</a>
);

export default function Page() {
  return (
    <BricklyShell active="privacy" title="Privacy Policy" intro={<><p>Brickly is a construction calculator and quoting app. This policy explains what happens to your information when you use it.</p><p className="mt-2 text-sm text-zinc-500">Last updated: {BRICKLY.lastUpdated}</p></>}>
      <Section id="summary" title="Summary">
        <p>Brickly has <strong className="text-white">no account and no server of its own</strong>. Everything you enter stays on your device. We do not collect, sell or share your personal information.</p>
      </Section>
      <Section id="device" title="Data stored on your device">
        <p>Your projects, measurements, material prices, client names, phone numbers and addresses, business details (name, tax ID, email, logo, seal or signature image), job site photos, client signatures drawn on screen, quotes, invoices and payment stages are saved only in the app’s storage on your device. We never receive them.</p>
        <p>The logo, seal and job site photos you choose from your photo library are resized and kept inside the app. Brickly only reads the photos you pick.</p>
        <p>Camera: Brickly asks for camera access only when you tap “Take a photo” to add a job site picture to a quote. The picture stays on your device and is never sent to us. You can refuse, or turn access off in your device settings; the rest of the app keeps working.</p>
        <p>When you share a quote (image or PDF), a spreadsheet or a backup file (which includes your photos and signatures), you choose where it goes (for example a messaging app or your files). That sharing happens under the policy of the app you send it to.</p>
        <p>Deleting the app deletes this data. Keep a backup file if you want to restore it later.</p>
      </Section>
      <Section id="ads" title="Advertising">
        <p>The free version shows ads from Google AdMob. AdMob may use device identifiers and coarse location to show and measure ads. In the EEA, UK and Switzerland we ask for your consent first. On iOS, personalised ads are only used if you allow tracking. Paid plans have no ads.</p>
        <p>See <A href="https://policies.google.com/technologies/partner-sites">how Google uses data</A>. You can reset or limit ad tracking in your device settings.</p>
      </Section>
      <Section id="purchases" title="Purchases">
        <p>Purchases are processed by the App Store or Google Play. We use RevenueCat to check which plan you own. RevenueCat receives an anonymous app user ID and your purchase receipts, not your name or payment details. See the <A href="https://www.revenuecat.com/privacy">RevenueCat privacy policy</A>.</p>
        <p>If your Pro Contractor subscription ends, your data is not locked or deleted.</p>
      </Section>
      <Section id="children" title="Children">
        <p>Brickly is a tool for adults and is not directed to children under 13. We do not knowingly collect information from children.</p>
      </Section>
      <Section id="changes" title="Changes">
        <p>We may update this policy. Changes will be posted on this page with a new date.</p>
      </Section>
      <Section id="contact" title="Contact">
        <p>Questions? Email <a href={`mailto:${BRICKLY.email}`} className="text-amber-300 underline underline-offset-4">{BRICKLY.email}</a>.</p>
      </Section>
    </BricklyShell>
  );
}
