import type { Metadata } from "next";
import BricklyShell, { BRICKLY, Section } from "../_components/BricklyShell";

export const metadata: Metadata = {
  title: "Brickly Support",
  description: "Help for Brickly, the offline construction calculator and contractor quote app.",
  alternates: { canonical: `${BRICKLY.siteUrl}${BRICKLY.basePath}/support` },
};

const FAQ = [
  ["How accurate are the results?", "Results are estimates based on common construction rules and regional default prices. Enter your own local prices to replace the defaults. Structural work should be checked by an engineer."],
  ["How do I send a quote to my client?", "Open a project, tap “View & send quote”, then send it as an image (WhatsApp, Zalo, LINE…) or as a PDF."],
  ["Will I lose my data if my subscription ends?", "No. Your projects, prices and issued quotes stay on your device and stay editable."],
  ["How do I move my data to a new phone?", "Settings → Backup → “Export backup file”, then import it on the new phone."],
  ["How do I restore my purchase?", "Open the Pro screen and tap “Restore purchases” using the same App Store / Google Play account."],
  ["How do I cancel a subscription?", "iPhone: Settings → your name → Subscriptions. Android: Google Play → Payments & subscriptions → Subscriptions."],
];

export default function Page() {
  return (
    <BricklyShell active="support" title="Support" intro={<p>Need help with Brickly? Check the answers below or email us. We usually reply within 2 business days.</p>}>
      <Section id="contact" title="Contact">
        <p><a href={`mailto:${BRICKLY.email}?subject=${encodeURIComponent("Brickly Support")}`} className="text-amber-300 underline underline-offset-4">{BRICKLY.email}</a>. Please include your phone model and app version.</p>
      </Section>
      <Section id="faq" title="Frequently asked questions">
        {FAQ.map(([q, a]) => (
          <div key={q} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-semibold text-white">{q}</p>
            <p className="mt-1">{a}</p>
          </div>
        ))}
      </Section>
    </BricklyShell>
  );
}
