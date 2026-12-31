import type { Metadata } from "next";
import Image from "next/image";
import BricklyShell, { BRICKLY, Section } from "./_components/BricklyShell";

const PAGE_URL = `${BRICKLY.siteUrl}${BRICKLY.basePath}`;
const OG_IMAGE = `${BRICKLY.siteUrl}${BRICKLY.img}/og.jpg`;
const TITLE = "Brickly – Construction Calculator & Quote Maker";
const DESCRIPTION =
  "Brickly is an offline construction calculator and quote maker for contractors, builders and home owners. Work out materials, estimate costs and send clear client quotes.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["Brickly", "construction calculator", "concrete calculator", "brick calculator", "material estimator", "contractor quote app"],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: PAGE_URL, siteName: BRICKLY.name, title: TITLE, description: DESCRIPTION, locale: "en_US", images: [{ url: OG_IMAGE, width: 1024, height: 500, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export const dynamic = "force-static";

const SCREENSHOTS = [
  "Send pro quotes in minutes",
  "Know exactly what to order",
  "Price by area and see your margin",
  "21 calculators for every trade",
  "Get extra work signed off",
  "Track every payment stage",
  "Know your profit on every job",
  "Your logo and seal on quotes",
];

const FEATURES = [
  ["21 calculators", "Concrete, brick, stairs, excavation, roof framing, plaster, paint, tiles, drywall, flooring, roofing, rebar and more, with a waste allowance you can change."],
  ["Metric or imperial", "Switch units at any time. Local cement bags, brick sizes and suggested prices are built in for 18 regions."],
  ["Projects and costs", "Combine calculations into one material list, then add your own prices and labor. Save a job as a template and reuse it."],
  ["Client quotes", "Send a quote as a PDF or image, with a separate internal copy for you."],
  ["Payment stages", "Tick each payment as it arrives and see what is still to collect."],
  ["Change orders", "Price extra work, get the client to sign it on your phone, and the contract total updates by itself."],
  ["Money spent", "Log what each job really costs. Pro Contractor shows the actual profit or loss."],
  ["Works offline", "No account needed. Your projects stay on your phone."],
];

const PLANS = [
  ["Free", "All 21 calculators and the unit converter, up to 3 projects. Includes ads, and quotes carry a watermark."],
  ["Pro", "One-time purchase. No ads, unlimited projects, change orders and job templates, quotes without the watermark, spreadsheet export and more photos per project."],
  ["Pro Contractor", "Monthly or yearly subscription. Everything in Pro, plus branded quotes, client copy options and the internal copy with your expected margin, and actual profit or loss for each job."],
];

function StoreBadge({ store, url }: { store: string; url: string }) {
  const base = "min-w-[160px] rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5";
  const inner = (
    <>
      <span className="block text-xs text-zinc-400">{url ? "Get it on" : "Coming soon to"}</span>
      <span className="block text-lg font-bold text-white">{store}</span>
    </>
  );
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`${base} hover:border-amber-300/60`}>{inner}</a>
  ) : (
    <div className={base}>{inner}</div>
  );
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: BRICKLY.name,
    description: DESCRIPTION,
    url: PAGE_URL,
    image: OG_IMAGE,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS",
    publisher: { "@type": "Organization", name: "HaniSoft", email: BRICKLY.email },
  };
  return (
    <BricklyShell
      active="home"
      title="Construction calculator and quote maker"
      intro={
        <>
          <p>Measure the job, get the materials, price it and send a clean quote to your client. Made for contractors, builders, handymen and people building their own home.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StoreBadge store="App Store" url={BRICKLY.appStoreUrl} />
            <StoreBadge store="Google Play" url={BRICKLY.playStoreUrl} />
          </div>
        </>
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex snap-x gap-3 overflow-x-auto pb-3" tabIndex={0} role="region" aria-label="Screenshots">
        {SCREENSHOTS.map((alt, i) => (
          <Image key={alt} src={`${BRICKLY.img}/screenshot-${i + 1}.webp`} alt={alt} width={720} height={1565} sizes="220px" priority={i < 3} className="h-auto w-[220px] shrink-0 snap-start rounded-2xl" />
        ))}
      </div>
      <Section id="features" title="Features">
        <div className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map(([name, text]) => (
            <div key={name} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <h3 className="font-semibold text-white">{name}</h3>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section id="plans" title="Plans">
        <dl className="space-y-3">
          {PLANS.map(([name, text]) => (
            <div key={name}>
              <dt className="font-semibold text-amber-300">{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-zinc-400">Prices are shown in the app before you buy.</p>
      </Section>
      <p className="text-sm text-zinc-500">Results are estimates. Have structural work checked by a qualified engineer or builder.</p>
    </BricklyShell>
  );
}
