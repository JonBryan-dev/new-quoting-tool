import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ALL_FAQS, FAQ_GROUPS, faqPageJsonLd } from "@/lib/faqs";
import { OG_BASE } from "@/lib/og";

const SITE_URL = "https://www.plumbgasrenewables.services";

export const metadata: Metadata = {
  title: "Air Source Heat Pump FAQs",
  description:
    "Straight answers on air source heat pumps: cost, the £7,500 grant, cold weather, noise, radiators, hot water and installation, from Stafford engineers.",
  alternates: { canonical: "/faqs" },
  openGraph: {
    ...OG_BASE,
    title: "Heat pump FAQs, answered by local engineers",
    description:
      "What a heat pump costs, who gets the £7,500 grant, whether it works in winter, and what installation involves.",
    url: `${SITE_URL}/faqs`,
  },
};

export default function FaqsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(ALL_FAQS)) }}
      />

      <section className="bg-gradient-to-br from-[#0c3560] via-[#144E82] to-[#4e7522] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={[{ label: "FAQs", href: "/faqs" }]} />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 max-w-3xl">
            Heat pump questions, <span className="text-[#c4dd9b]">answered</span>
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mb-6">
            The questions Staffordshire homeowners ask us most, answered by the engineers
            who survey and install heat pumps every week. No jargon, no sales pitch.
          </p>
          <div className="flex flex-wrap gap-2">
            {FAQ_GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex items-center bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors backdrop-blur"
              >
                {g.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {FAQ_GROUPS.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">{group.title}</h2>
                <div className="space-y-3">
                  {group.faqs.map((f) => (
                    <details key={f.id} id={f.id} className="bg-white border border-gray-200 rounded-xl p-4 group scroll-mt-24">
                      <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center gap-4">
                        <h3 className="text-base">{f.q}</h3>
                        <span className="text-gray-400 group-open:rotate-45 transition-transform text-xl leading-none shrink-0">+</span>
                      </summary>
                      <p className="text-gray-600 text-sm mt-3">{f.a}</p>
                      {f.link && (
                        <Link
                          href={f.link.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4e7522] hover:underline mt-3"
                        >
                          {f.link.label}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl border border-green-100 p-6">
              <h2 className="font-bold text-gray-900 mb-2">Still got a question?</h2>
              <p className="text-sm text-gray-600 mb-4">
                The free heat loss survey answers it for your home specifically, with a
                fixed price and the £7,500 grant already taken off.
              </p>
              <Link
                href="/book"
                className="block text-center bg-[#83b54b] hover:bg-[#74a43f] text-[#213311] px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                Book Free Survey
              </Link>
              <a
                href="tel:07872626573"
                className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-[#144E82]"
              >
                <Phone className="w-4 h-4" />
                07872 626573
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-3">In-depth guides</h2>
              <ul className="space-y-3 text-sm">
                {[
                  { href: "/guides/heat-pump-cost-staffordshire-2026", label: "Heat pump costs in Staffordshire (2026)" },
                  { href: "/guides/heat-pump-vs-gas-boiler-running-costs", label: "Heat pump vs gas boiler running costs" },
                  { href: "/boiler-upgrade-scheme", label: "The £7,500 grant explained" },
                  { href: "/zerodisrupt", label: "ZeroDisrupt: heat pumps from around £3,000" },
                  { href: "/guides", label: "All guides" },
                ].map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="flex gap-2 text-[#144E82] hover:underline">
                      <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-[#4e7522]" />
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#144E82] to-[#4e7522] py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Find out what a heat pump would cost for your home
          </h2>
          <p className="text-blue-100 mb-6">
            Free survey, fixed price, £7,500 grant handled for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 bg-[#83b54b] hover:bg-[#74a43f] text-[#213311] px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Book Your Free Survey
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/quote/heatpump"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors backdrop-blur"
            >
              Get an Instant Estimate
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
