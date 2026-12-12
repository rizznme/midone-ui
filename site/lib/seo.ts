// What search engines read about the site and its maker, besides each page's title and
// description: the structured data (schema.org JSON-LD) pages put in <head>.
export const SITE = "https://midone-ui.com";
export const REPO = "https://github.com/rizznme/midone-ui";

/** Left4code, who makes Midone UI and the templates. */
export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE}/#left4code`,
  name: "Left4code",
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  sameAs: [REPO, "https://themeforest.net/user/left4code"],
};

/** A trail of [name, path] as BreadcrumbList. */
export const breadcrumbs = (trail: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
});
