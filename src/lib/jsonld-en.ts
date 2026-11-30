const SITE = "https://syncflow.vn";
const ORG = { "@id": `${SITE}/#org` };

type Trail = [name: string, path: string][];

/** English URL helper: path is the English path including "/en" (no trailing slash). */
const url = (path: string) => `${SITE}${path}/`;

export function breadcrumbLdEn(trail: Trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/en"], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: url(path),
    })),
  };
}

export function serviceLdEn(path: string, name: string, description: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: url(path),
    inLanguage: "en",
    provider: ORG,
  };
}
