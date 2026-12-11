import Link from "next/link";

const SITE_URL = "https://www.plumbgasrenewables.services";

export interface Crumb {
  label: string;
  href: string;
  /** In the BreadcrumbList schema only, not drawn on the page. */
  hidden?: boolean;
}

// The breadcrumb trail drawn at the top of each inner page, and the
// matching BreadcrumbList schema, from one list so the two never drift.
// Google uses the schema to show "Home › Services › ..." in place of
// the bare URL in search results. "Home" is added here, never passed in.
// The last crumb is the page itself: drawn as plain text, not a link.
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const shown = trail.filter((c) => !c.hidden);
  const current = trail[trail.length - 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: `${SITE_URL}${c.href === "/" ? "/" : c.href}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-blue-200 mb-4">
        {shown.map((c, i) => (
          <span key={c.href}>
            {i > 0 && <span className="mx-2">/</span>}
            {c === current ? (
              <span className="text-white" aria-current="page">{c.label}</span>
            ) : (
              <Link href={c.href} className="hover:text-white">{c.label}</Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
