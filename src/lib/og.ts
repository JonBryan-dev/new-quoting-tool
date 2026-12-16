// What every page's openGraph starts from. A page that sets its own
// openGraph (most do, for their own share title) replaces the layout's
// whole object rather than merging with it, so without this the share
// picture, site name and locale were only on the homepage.
export const OG_BASE = {
  siteName: "PlumbGas Renewables",
  locale: "en_GB",
  type: "website" as const,
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "PG Renewables: air source heat pump installation across Staffordshire, £7,500 grant handled for you",
    },
  ],
};
