import Link from "next/link";
import { Leaf, Shield, Award } from "lucide-react";
import { towns } from "@/lib/towns";

const SERVICE_LINKS = [
  { href: "/book", label: "Free Heat Loss Survey" },
  { href: "/zerodisrupt", label: "ZeroDisrupt, £3k Heat Pumps" },
  { href: "/services/heat-pump-installation", label: "Heat Pump Installation" },
  { href: "/services/heat-pump-servicing", label: "Heat Pump Servicing" },
  { href: "/services/underfloor-heating", label: "Underfloor Heating" },
  { href: "/services/air-conditioning", label: "Air Conditioning" },
  { href: "/services/boiler-installation", label: "Boiler Installation" },
  { href: "/services/boiler-servicing", label: "Boiler Servicing & Repairs" },
];

// "Key information" in the IMS sense: the grant, advice and trust pages
// a homeowner checks before getting in touch.
const ADVICE_LINKS = [
  { href: "/boiler-upgrade-scheme", label: "£7,500 Grant Guide" },
  { href: "/oil-boiler-grant", label: "£9,000 Oil & LPG Grant" },
  { href: "/faqs", label: "Heat Pump FAQs" },
  { href: "/guides", label: "Guides & Advice" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/accreditations", label: "Accreditations" },
  { href: "/about", label: "About Us" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#144E82] rounded-lg flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#c4dd9b]" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-white">PG</span>{" "}
                <span className="text-[#83b54b]">Renewables</span>
              </span>
            </div>
            <p className="text-sm mb-4">
              Air source heat pump installation and free heat loss surveys across
              Staffordshire, from the team behind PlumbGas Services, trusted local
              heating engineers since 2003.
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <div className="flex items-center gap-1.5 text-xs bg-gray-800 px-2.5 py-1.5 rounded-lg">
                <Shield className="w-3.5 h-3.5 text-[#4e7522]" />
                <span className="text-gray-300">Gas Safe</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-gray-800 px-2.5 py-1.5 rounded-lg">
                <Award className="w-3.5 h-3.5 text-[#4e7522]" />
                <span className="text-gray-300">Which? Trusted</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-gray-800 px-2.5 py-1.5 rounded-lg">
                <Shield className="w-3.5 h-3.5 text-[#144E82]" />
                <span className="text-gray-300">MCS</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Grants &amp; Advice</h3>
            <ul className="space-y-2 text-sm">
              {ADVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
              <li><a href="https://www.trustpilot.com/review/plumbgas.services" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold mb-4">Heat Pump Installers Near You</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {towns.map((town) => (
                <li key={town.slug}>
                  <Link href={`/heat-pumps/${town.slug}`} className="hover:text-white transition-colors">{town.name}</Link>
                </li>
              ))}
              <li className="col-span-2 pt-1">
                <Link href="/heat-pumps" className="hover:text-white transition-colors">All areas &rarr;</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:07872626573" className="hover:text-white transition-colors font-medium">
                  07872 626573
                </a>
              </li>
              <li>
                <a href="mailto:info@plumbgasrenewables.services" className="hover:text-white transition-colors break-all">
                  info@plumbgasrenewables.services
                </a>
              </li>
              <li>27 Barnbank Lane, Stafford ST17 9HB</li>
              <li>Mon &ndash; Fri: 8am &ndash; 7pm</li>
              <li className="pt-2 text-xs text-gray-500">
                Serving Stafford, Stone, Uttoxeter, Cannock, Lichfield, Stoke-on-Trent
                &amp; all of Staffordshire
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center space-y-1.5">
          <p>
            PG Renewables is the renewables arm of{" "}
            <a
              href="https://www.plumbgas.services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 underline hover:text-white"
            >
              PlumbGas Services
            </a>
            , Stafford&apos;s trusted heating company since 2003.
          </p>
          <p>
            &copy; {new Date().getFullYear()} PlumbGas Renewables. All rights reserved.
            PG Renewables is the trading name of Jon Bryan, 27 Barnbank Lane, Stafford ST17 9HB.
          </p>
        </div>
      </div>
    </footer>
  );
}
