import Link from "next/link";
import {
  ArrowRight, Shield, Star, Award, MapPin, Phone, Leaf,
  PoundSterling, TrendingDown, Thermometer, Ruler, ClipboardCheck,
  Wrench, CalendarCheck, Flame, Volume2, BatteryCharging,
  Snowflake, Layers, Zap, HelpCircle,
} from "lucide-react";

import { towns } from "@/lib/towns";
import HeatGeekEstimateSection from "@/components/heatgeek/HeatGeekEstimateSection";
import InstallGallery from "@/components/InstallGallery";
import BackgroundVideo from "@/components/BackgroundVideo";
import { photosFor } from "@/lib/install-photos";
import { HOMEPAGE_FAQS, faqPageJsonLd } from "@/lib/faqs";

// What we do, each card linking to its own page. Search engines judge a
// page partly by how strongly the site links to it, and the homepage is
// the strongest page we have; before this section the service pages were
// only reachable from the menu.
const SERVICES = [
  {
    href: "/services/heat-pump-installation",
    icon: <Thermometer className="w-6 h-6" />,
    title: "Air source heat pump installation",
    desc: "MCS-certified installs from Vaillant, Viessmann and Daikin, designed room by room, with the £7,500 grant taken off.",
  },
  {
    href: "/services/heat-loss-surveys",
    icon: <Ruler className="w-6 h-6" />,
    title: "Free heat loss surveys",
    desc: "A 45-minute, room-by-room survey that sizes your heat pump properly and fixes your price.",
  },
  {
    href: "/zerodisrupt",
    icon: <Zap className="w-6 h-6" />,
    title: "ZeroDisrupt heat pumps",
    desc: "A heat pump for the price of a gas boiler, from around £3,000 installed after the grant.",
  },
  {
    href: "/services/heat-pump-servicing",
    icon: <Wrench className="w-6 h-6" />,
    title: "Heat pump servicing",
    desc: "Annual servicing that keeps the manufacturer warranty valid, on any make, whoever installed it.",
  },
  {
    href: "/services/underfloor-heating",
    icon: <Layers className="w-6 h-6" />,
    title: "Underfloor heating",
    desc: "The perfect partner for a heat pump, including low-profile systems over your existing floor.",
  },
  {
    href: "/services/air-conditioning",
    icon: <Snowflake className="w-6 h-6" />,
    title: "Air conditioning",
    desc: "Air-to-air heat pumps that cool in summer and heat efficiently in winter.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section, video background with gradient fallback/overlay */}
      <section className="bg-gradient-to-br from-[#0c3560] via-[#144E82] to-[#4e7522] text-white relative overflow-hidden">
        <BackgroundVideo
          src="/hero-survey.mp4"
          poster="/install-heat-pump-twin-fan-sun.jpg"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0c3560]/90 via-[#144E82]/80 to-[#4e7522]/75" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-green-50 px-4 py-1.5 rounded-full text-sm mb-6 backdrop-blur">
              <Leaf className="w-4 h-4 text-[#c4dd9b]" />
              &pound;7,500 government grant &bull; MCS &bull; Which? Trusted Traders
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Cut your heating bills with an{" "}
              <span className="text-[#c4dd9b]">air source heat pump</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-2xl">
              Book a <strong className="text-white">free heat loss survey</strong> and get a
              fixed-price heat pump quote with the &pound;7,500 Boiler Upgrade Scheme grant
              already applied. Local, trusted engineers covering all of Staffordshire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
            <p className="text-blue-200 text-sm mt-4">
              Heat pumps from around &pound;3,000, the same price as a gas boiler &bull; Free survey, no obligation &bull;{" "}
              <a href="tel:07872626573" className="underline hover:text-white font-semibold">Call Now</a>
            </p>
          </div>
        </div>
      </section>

      {/* ZeroDisrupt promo band */}
      <Link
        href="/zerodisrupt"
        className="block bg-[#4e7522] hover:bg-[#3f5e1b] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-center gap-3 text-white text-sm sm:text-base font-semibold text-center">
          <span className="hidden sm:inline-flex bg-white/20 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide">New</span>
          <span>ZeroDisrupt has landed: a heat pump for the price of a gas boiler, from around &pound;3,000</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </div>
      </Link>

      {/* Trust Bar */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { href: "/accreditations", icon: <Shield className="w-8 h-8 text-[#144E82] shrink-0" />, title: "MCS & Gas Safe", sub: "Fully accredited engineers" },
              { href: "https://www.trustpilot.com/review/plumbgas.services", icon: <Star className="w-8 h-8 text-[#4e7522] shrink-0" />, title: "4.9★ on Trustpilot", sub: "270+ five-star reviews" },
              { href: "/accreditations", icon: <Award className="w-8 h-8 text-[#4e7522] shrink-0" />, title: "Which? Trusted", sub: "Independently endorsed" },
              { href: "/heat-pumps", icon: <MapPin className="w-8 h-8 text-[#144E82] shrink-0" />, title: "Local Since 2003", sub: "Covering all Staffordshire" },
            ].map((item) => {
              const inner = (
                <>
                  {item.icon}
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                    <p className="text-xs text-gray-500">{item.sub}</p>
                  </div>
                </>
              );
              return item.href.startsWith("http") ? (
                <a key={item.title} href={item.href} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                  {inner}
                </a>
              ) : (
                <Link key={item.title} href={item.href} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grant explainer */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 text-[#4e7522] px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                <PoundSterling className="w-4 h-4" />
                Boiler Upgrade Scheme
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                The government pays &pound;7,500 towards your heat pump
              </h2>
              <p className="text-lg text-gray-500 mb-6">
                If you&apos;re replacing a gas, oil or LPG boiler, the Boiler Upgrade Scheme
                takes &pound;7,500 straight off the price of an air source heat pump. We handle
                the whole grant application for you, there&apos;s no paperwork on your side.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Grant deducted directly from your quote, nothing to claim back",
                  "3–4x more efficient than a gas boiler",
                  "No gas bills, no flue, no annual gas safety worries",
                  "Future-proof: new gas boilers face phase-out from 2035",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <Leaf className="w-5 h-5 text-[#4e7522] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/quote/heatpump"
                className="inline-flex items-center gap-2 bg-[#83b54b] hover:bg-[#74a43f] text-[#213311] px-6 py-3.5 rounded-xl font-semibold transition-colors"
              >
                See What You&apos;d Pay
                <ArrowRight className="w-5 h-5" />
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                Or read our{" "}
                <Link href="/guides/heat-pump-cost-staffordshire-2026" className="text-[#4e7522] underline">
                  2026 Staffordshire heat pump cost guide
                </Link>{" "}
                for what installations really cost around here.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-3xl border border-green-100 p-8">
              <p className="text-sm font-medium text-gray-500 mb-6">Typical 3-bed semi in Stafford</p>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Heat pump + full installation</span>
                  <span className="text-xl font-bold text-gray-900">&pound;10,500</span>
                </div>
                <div className="flex justify-between items-center text-[#4e7522]">
                  <span className="flex items-center gap-2 font-medium">
                    <Leaf className="w-4 h-4" />
                    Boiler Upgrade Scheme grant
                  </span>
                  <span className="text-xl font-bold">-&pound;7,500</span>
                </div>
                <div className="border-t-2 border-dashed border-green-200 pt-4 flex justify-between items-center">
                  <span className="font-semibold text-gray-900">You pay</span>
                  <span className="text-4xl font-bold text-gray-900">&pound;3,000</span>
                </div>
                <div className="bg-white rounded-xl p-4 flex items-center gap-3 mt-2">
                  <TrendingDown className="w-6 h-6 text-[#4e7522] shrink-0" />
                  <p className="text-sm text-gray-600">
                    Plus save around <strong className="text-gray-900">&pound;300&ndash;£600 a year</strong> on
                    running costs vs an older gas boiler
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant estimate, Heat Geek */}
      <section className="bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <HeatGeekEstimateSection compact />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How it works
            </h2>
            <p className="text-lg text-gray-500">
              From first look to warm home in four simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <CalendarCheck className="w-7 h-7" />,
                step: "1",
                title: "Book your free survey",
                description: "Pick a day that suits you. A local engineer visits, it takes about 45 minutes.",
              },
              {
                icon: <Ruler className="w-7 h-7" />,
                step: "2",
                title: "We measure your home",
                description: "A proper room-by-room heat loss calculation, so your heat pump is sized right, never guesswork.",
              },
              {
                icon: <ClipboardCheck className="w-7 h-7" />,
                step: "3",
                title: "Fixed-price quote",
                description: "Your exact price with the £7,500 grant already applied. No hidden extras, no pressure.",
              },
              {
                icon: <Wrench className="w-7 h-7" />,
                step: "4",
                title: "We install & handle the grant",
                description: "MCS-certified installation, grant paperwork done for you, 2-year workmanship warranty.",
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl border border-gray-200 p-6 relative">
                <span className="absolute top-6 right-6 text-4xl font-bold text-gray-100">{item.step}</span>
                <div className="w-14 h-14 bg-green-50 text-[#4e7522] rounded-xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#144E82] hover:bg-[#0e3a63] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Book Your Free Heat Loss Survey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Real install photos */}
      <section className="bg-white border-y border-gray-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our work, not stock photos
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Real installations by our own engineers across Staffordshire, tidy
              pipework, neat siting, and plant rooms we&apos;re proud to photograph.
            </p>
          </div>
          <InstallGallery photos={photosFor("homepage")} columns={4} />
          <div className="text-center mt-8">
            <Link
              href="/services/heat-pump-installation"
              className="inline-flex items-center gap-2 text-[#144E82] font-semibold hover:underline"
            >
              See more of our installs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why heat pump benefits */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Staffordshire homes are switching
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <PoundSterling className="w-6 h-6" />,
                title: "£7,500 off, guaranteed",
                desc: "The Boiler Upgrade Scheme grant comes straight off your quote. We're accredited to claim it for you.",
              },
              {
                icon: <TrendingDown className="w-6 h-6" />,
                title: "Lower running costs",
                desc: "Heat pumps turn 1kW of electricity into 3–4kW of heat. Most homes save hundreds per year.",
              },
              {
                icon: <Volume2 className="w-6 h-6" />,
                title: "Quiet & low maintenance",
                desc: "Modern units run at around 35dB, quieter than a fridge, with no annual gas safety certificate needed.",
              },
              {
                icon: <BatteryCharging className="w-6 h-6" />,
                title: "Future-proof your home",
                desc: "Zero emissions at home, pairs beautifully with solar, and adds value as gas boilers phase out.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="w-12 h-12 bg-green-50 text-[#4e7522] rounded-xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white border-y border-gray-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Heat pump installation and more, from one local team
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From the first survey to the annual service, the same Stafford engineers
              design, install and look after your system.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-[#4e7522]/40 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-green-50 text-[#4e7522] rounded-xl flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{service.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#144E82] group-hover:underline">
                  Find out more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section id="brands" className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Trusted heat pump brands we install
            </h2>
            <p className="text-lg text-gray-500">
              We only fit proven, efficient units from leading manufacturers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Vaillant", range: "aroTHERM plus", desc: "German engineering, natural refrigerant, ultra quiet", warranty: "Up to 7 years" },
              { name: "Viessmann", range: "Vitocal 150-A", desc: "Exceptional efficiency with COP up to 5.0", warranty: "Up to 10 years" },
              { name: "Daikin", range: "Altherma 3", desc: "High output for larger homes, heating & cooling", warranty: "Up to 5 years" },
            ].map((brand) => (
              <div
                key={brand.name}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Thermometer className="w-7 h-7 text-[#4e7522]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{brand.name}</h3>
                <p className="text-sm font-medium text-[#4e7522] mb-1">{brand.range}</p>
                <p className="text-sm text-gray-500 mb-1">{brand.desc}</p>
                <p className="text-xs text-[#144E82] font-medium">{brand.warranty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section id="coverage" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Covering the whole of Staffordshire
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Based in Stafford, our engineers carry out free heat loss surveys and heat pump
              installations across the county and surrounding areas.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {towns.map((town) => (
              <Link
                key={town.slug}
                href={`/heat-pumps/${town.slug}`}
                className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium hover:border-[#4e7522]/50 hover:text-[#4e7522] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#4e7522]" />
                {town.name}
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-gray-400 mt-6">
            Tap your town for local prices and advice, or see{" "}
            <Link href="/heat-pumps" className="text-[#144E82] underline">everywhere we cover</Link>.
            Not listed? If you&apos;re in or around Staffordshire, we almost certainly cover you,{" "}
            <a href="tel:07872626573" className="text-[#144E82] underline">give us a ring</a>.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="bg-white border-t border-gray-100 py-16 sm:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(HOMEPAGE_FAQS)) }}
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Heat pump questions we hear every week
            </h2>
            <p className="text-lg text-gray-500">
              Straight answers from the engineers who survey and install them.
            </p>
          </div>
          <div className="space-y-3">
            {HOMEPAGE_FAQS.map((f) => (
              <details key={f.id} className="bg-white border border-gray-200 rounded-xl p-4 group">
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
          <div className="text-center mt-8">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 text-[#144E82] font-semibold hover:underline"
            >
              <HelpCircle className="w-5 h-5" />
              See all heat pump FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Boilers secondary */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-50 text-red-500 rounded-xl flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Not ready for a heat pump? We still fit boilers.
                </h3>
                <p className="text-sm text-gray-500 max-w-xl">
                  Get a fixed-price quote for a new Worcester Bosch, Vaillant, Ideal or Navien
                  boiler in 90 seconds, from &pound;1,595 fully installed.
                </p>
              </div>
            </div>
            <Link
              href="/quote/boiler"
              className="inline-flex items-center gap-2 bg-[#144E82] hover:bg-[#0e3a63] text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap"
            >
              Boiler Quotes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#144E82] to-[#4e7522] py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Your free heat loss survey is the first step
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            No cost, no obligation, no pushy sales, just an honest, accurate picture of
            what a heat pump would look like for your home and your bills.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 bg-[#83b54b] hover:bg-[#74a43f] text-[#213311] px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Book Your Free Survey
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:07872626573"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors backdrop-blur"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
