// The heat pump FAQ hub (/faqs), grouped the way homeowners ask, and
// the short set the homepage shows. One list so an answer is only ever
// written once. Every figure here matches what the service pages already
// say (costs, grant rules, install days, warranties): change it there
// and here together. Plain text answers, because they also go into the
// FAQPage schema; `link` is drawn after the answer on the page only.

export interface Faq {
  id: string;
  q: string;
  a: string;
  link?: { href: string; label: string };
}

export interface FaqGroup {
  id: string;
  title: string;
  faqs: Faq[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "costs-and-grants",
    title: "Costs and grants",
    faqs: [
      {
        id: "cost",
        q: "How much does an air source heat pump cost?",
        a: "Most fully installed systems in Staffordshire come to £10,000 to £14,000 before the grant, depending on the size of your home and whether radiators or a hot water cylinder need upgrading. The £7,500 Boiler Upgrade Scheme grant comes straight off that, and our ZeroDisrupt heat pumps start from around £3,000 installed after the grant, about the same as a new gas boiler. Your free heat loss survey gives you an exact fixed price.",
        link: { href: "/guides/heat-pump-cost-staffordshire-2026", label: "Read the 2026 Staffordshire heat pump cost guide" },
      },
      {
        id: "grant",
        q: "Who qualifies for the £7,500 Boiler Upgrade Scheme grant?",
        a: "You qualify if you own your home in England or Wales, you're replacing a gas, oil or LPG boiler (or other fossil fuel heating), and the property has a valid EPC. Landlords and self-builds usually qualify; most new-build homes do not. As an MCS-certified installer we apply for the grant on your behalf and take it off your quote, so you never handle the paperwork or wait for the money.",
        link: { href: "/boiler-upgrade-scheme", label: "The £7,500 grant explained" },
      },
      {
        id: "oil-grant",
        q: "Is there a bigger grant for homes heated by oil or LPG?",
        a: "Yes. Homes off the mains gas grid that are heated by oil or LPG currently get £9,000 towards an air source heat pump instead of £7,500, until 31 March 2027. These homes also tend to see the biggest running cost savings from switching.",
        link: { href: "/oil-boiler-grant", label: "The £9,000 oil and LPG grant" },
      },
      {
        id: "running-costs",
        q: "Will a heat pump be cheaper to run than my boiler?",
        a: "A heat pump turns 1kW of electricity into 3 to 4kW of heat, so it can beat gas, and it comfortably beats oil, LPG and electric heating. How much you save depends on design: a system sized from a proper heat loss survey and running at a low flow temperature, on a heat pump friendly electricity tariff, is where running costs get genuinely cheap.",
        link: { href: "/guides/heat-pump-vs-gas-boiler-running-costs", label: "Heat pump vs gas boiler running costs" },
      },
    ],
  },
  {
    id: "how-heat-pumps-work",
    title: "How heat pumps work",
    faqs: [
      {
        id: "how-it-works",
        q: "How does an air source heat pump work?",
        a: "An outdoor unit draws heat from the outside air, even on a cold day, and a compressor raises it to a useful temperature. That heat goes into the water in your central heating, to warm your radiators or underfloor heating, and into a hot water cylinder for your taps and showers. It works like a fridge in reverse, which is why it delivers several units of heat for every unit of electricity it uses.",
      },
      {
        id: "cold-weather",
        q: "Do heat pumps work in cold weather?",
        a: "Yes. Modern air source heat pumps deliver full heating output well below freezing and keep working down to around minus 20°C, far colder than a Staffordshire winter. They have heated homes in Scandinavia for decades. The key is correct sizing, which is exactly what the room-by-room heat loss survey is for.",
      },
      {
        id: "noise",
        q: "Are air source heat pumps noisy?",
        a: "Not the modern units we fit. They run at around 35dB, quieter than a fridge, and we site the outdoor unit with your neighbours in mind so it meets the noise conditions for permitted development.",
      },
      {
        id: "hot-water",
        q: "Can a heat pump heat my hot water as well?",
        a: "Yes. A heat pump system includes a hot water cylinder sized for your household, so showers and baths work just as they do now. If you have a combi boiler today, the cylinder usually goes in an airing cupboard, loft or garage, and we plan where at your survey.",
      },
      {
        id: "radiators",
        q: "Will I need new radiators?",
        a: "Sometimes, but less often than people expect. Heat pumps run at lower flow temperatures than boilers, so each radiator needs enough surface area for its room. Our survey checks every radiator against its room's heat demand. Typically only two or three need upsizing in an average home, many need none, and any changes are itemised in your fixed quote.",
        link: { href: "/services/heat-loss-surveys", label: "What the heat loss survey checks" },
      },
      {
        id: "underfloor",
        q: "Does underfloor heating work with a heat pump?",
        a: "It is the ideal pairing. A floor heats a room with water at just 30 to 40°C, exactly where a heat pump is most efficient. Low-profile overlay systems can go on top of an existing floor, and many homes have underfloor heating downstairs with radiators upstairs.",
        link: { href: "/services/underfloor-heating", label: "Underfloor heating with heat pumps" },
      },
    ],
  },
  {
    id: "installation",
    title: "Surveys and installation",
    faqs: [
      {
        id: "survey",
        q: "What happens at the free heat loss survey?",
        a: "A local engineer visits for around 45 minutes and measures every room, its walls, windows and insulation, to work out exactly how much heat your home needs. You then get a fixed, itemised quote for the right-sized heat pump with the grant already taken off. It is free and there is no obligation.",
        link: { href: "/book", label: "Book your free heat loss survey" },
      },
      {
        id: "suitable",
        q: "Is my home suitable for a heat pump?",
        a: "Most homes are, including many older ones. Solid-wall and older properties lose heat faster, so the survey is how you find out for certain. If the numbers say a little insulation first would make a real difference, we will tell you that rather than sell you an oversized system.",
      },
      {
        id: "planning",
        q: "Do I need planning permission for a heat pump?",
        a: "Almost never. Air source heat pumps are permitted development for most homes in England, provided the unit meets the siting and noise conditions. Listed buildings and conservation areas can need consent, and we will flag this at your survey if it applies.",
      },
      {
        id: "install-time",
        q: "How long does a heat pump installation take?",
        a: "Most installations take 2 to 4 days. A straightforward swap sits at the shorter end; adding a cylinder, upgrading several radiators or running new pipework takes longer. Your hot water is restored each evening, and we agree the schedule with you before we start.",
      },
      {
        id: "old-boiler",
        q: "What happens to my old boiler?",
        a: "We decommission and remove it as part of the installation, including safely capping the gas supply if you want to keep the meter for cooking. Removal and disposal are included in your fixed price.",
      },
    ],
  },
  {
    id: "after-installation",
    title: "Servicing, warranties and choosing an installer",
    faqs: [
      {
        id: "servicing",
        q: "Does a heat pump need servicing?",
        a: "Yes, once a year. Almost every manufacturer requires an annual service to keep the warranty valid, and a service catches small problems that quietly cost you efficiency. We service all major brands, including heat pumps we did not install.",
        link: { href: "/services/heat-pump-servicing", label: "Heat pump servicing" },
      },
      {
        id: "warranty",
        q: "What warranty comes with a new heat pump?",
        a: "The heat pump carries its manufacturer warranty, up to 7 years on Vaillant and up to 10 years on Viessmann, and our own 2-year workmanship warranty covers the installation itself.",
      },
      {
        id: "brands",
        q: "Which heat pump brands do you install?",
        a: "We fit proven units from Vaillant (aroTHERM plus), Viessmann (Vitocal) and Daikin (Altherma), choosing the model and size from your heat loss survey rather than pushing one brand.",
      },
      {
        id: "mcs",
        q: "Why does it matter that an installer is MCS certified?",
        a: "MCS is the UK quality mark for renewable heating. Only an MCS-certified installer can claim the Boiler Upgrade Scheme grant, our designs and installations are independently audited, and every system is registered with a certificate you will need for warranties and when you sell your home.",
        link: { href: "/accreditations", label: "Our accreditations" },
      },
      {
        id: "areas",
        q: "Which areas do you cover?",
        a: "We are based in Stafford and install heat pumps across Staffordshire, including Stone, Uttoxeter, Cannock, Rugeley, Lichfield, Tamworth, Burton upon Trent, Stoke-on-Trent, Newcastle-under-Lyme, Leek, Cheadle, Penkridge, Eccleshall and Gnosall, plus Market Drayton just over the Shropshire border.",
        link: { href: "/heat-pumps", label: "See every town we cover" },
      },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.faqs);

// The six the homepage shows: the questions most people ask first.
const HOMEPAGE_IDS = ["cost", "grant", "cold-weather", "noise", "radiators", "install-time"];
export const HOMEPAGE_FAQS: Faq[] = HOMEPAGE_IDS.map(
  (id) => ALL_FAQS.find((f) => f.id === id) as Faq,
);

export function faqPageJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
