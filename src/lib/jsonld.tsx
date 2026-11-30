const SITE = "https://syncflow.vn";
const ORG = { "@id": `${SITE}/#org` };

type Trail = [name: string, path: string][];

const url = (path: string) => `${SITE}${path}/`;

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbLd(trail: Trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Trang chủ", ""], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: path === "" ? `${SITE}/` : url(path),
    })),
  };
}

export function serviceLd(path: string, name: string, description: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: url(path),
    provider: ORG,
    areaServed: { "@type": "Country", name: "VN" },
  };
}

export function articleLd(path: string, headline: string, description: string) {
  return {
    "@type": "Article",
    headline,
    description,
    inLanguage: "vi-VN",
    mainEntityOfPage: url(path),
    author: ORG,
    publisher: ORG,
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
