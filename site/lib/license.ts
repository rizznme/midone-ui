// The Midone Templates license, in plain words: what a purchase on this site allows. One
// license for every template in the store (Midone, Kez, Rocketman and Tailwise), held by one person (Pro) or one company (Team), yearly or for good. /templates/license/ shows it, and
// the same text goes into LICENSE.md in the buyers' repository (midone-docs/publish-repo.sh).
// Copies bought on ThemeForest come under Envato's own license instead.
export const LICENSE_UPDATED = "December 25, 2026";

export const LICENSE_SUMMARY = {
  can: [
    "Use every template in as many projects as you like, for yourself or for clients",
    "Build products you sell, including paid apps and SaaS, on top of them",
    "Change, combine and cut the code however you need",
    "Give the code to an AI assistant to help you build your own project",
  ],
  cannot: [
    "Sell, share or give away the templates themselves, changed or not",
    "Make them part of a UI kit, theme, template or code generator that others can use",
    "Publish the source where others can copy it, such as a public repository",
    "Share a Pro license between several people (a team needs Team)",
  ],
};

export const LICENSE_SECTIONS: { title: string; text: string[] }[] = [
  {
    title: "Who holds the license",
    text: [
      "A Pro license, yearly or lifetime, belongs to one person: the one who bought it, or the one a company bought it for. Everyone else who works with the template code needs a license of their own. Its Pro key, for the CLI and AI agents, works on up to 3 of that person's devices.",
      "A Team license, yearly or lifetime, belongs to one company or organisation, including an agency, and covers up to 10 people there who work with the template code: its employees, and the contractors working on its own projects. Its Team key gives each of them a seat in the CLI and AI agents; a seat given back (pro logout, or on the Polar purchases page) can go to someone else. It does not cover other companies, such as a client's own developers, or a company it is part of.",
      "People who only use what you build, such as your clients, your users or the staff of a store, need no license.",
    ],
  },
  {
    title: "What it covers",
    text: [
      "The Midone templates (Midone Vue, Midone React, Midone Svelte, Midone HTML and Midone Laravel) the Kez templates (Kez React, Kez Vue, Kez Svelte, Kez HTML and Kez Laravel), the Rocketman templates (Rocketman Vue, Rocketman React, Rocketman HTML and Rocketman Laravel) and the Tailwise templates (Tailwise Vue, Tailwise React, Tailwise HTML and Tailwise Laravel), and their updates. A lifetime license also covers every template added to the store later; a yearly one, those added while it runs. The free Midone UI component library stays under its own MIT license. A copy bought on ThemeForest comes under Envato's license, not this one.",
    ],
  },
  {
    title: "What you may do",
    text: [
      "Use the templates in any number of projects, personal or commercial, including work you do for clients. Change them as much as you like. Sell what you build with them, as long as what you sell is a product of its own and not the templates.",
      "When you build for a client, you may hand over the finished project with its code. The client may keep running and changing that project, but may not use the template code to start other projects without a license of their own.",
    ],
  },
  {
    title: "What you may not do",
    text: [
      "Resell, share, give away or sublicense the templates or any substantial part of them, as they are or changed. Put them in anything whose purpose is to let others build their own screens, such as a UI kit, theme, template, starter, design library, website builder or code generator. Publish the source in a public place, such as a public repository or a public package.",
      "Use the templates to train or tune a machine learning model, or to build a tool that produces them or something close to them.",
    ],
  },
  {
    title: "Updates and support",
    text: [
      "Updates, and the templates added later, arrive in the private GitHub repository: for good with a lifetime license, and while a yearly one runs. Help by email, from the people who made the templates, lasts 12 months from the purchase with a lifetime license and as long as a yearly one runs.",
      "When a yearly license is not renewed, access to the repository stops, and with it new templates, updates and help. Everything you downloaded before then stays yours to use under these terms, in old projects and new ones.",
    ],
  },
  {
    title: "Ownership",
    text: ["The templates stay the work of Left4code. You get the right to use them as above; you do not get the copyright."],
  },
  {
    title: "When the license ends",
    text: [
      "If you break these terms, the license ends and you must stop using the templates in new work. A refunded purchase ends the license as well. Projects you finished and handed over before then may keep running.",
    ],
  },
  {
    title: "No warranty",
    text: [
      'The templates are provided "as is", without warranty of any kind. Left4code is not liable for any damage that comes from using them. Look over what you ship, as you would any code you did not write yourself.',
    ],
  },
];

/** The same license as Markdown, for LICENSE.md in the buyers' repository. */
export function licenseMarkdown(): string {
  const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
  return [
    "# Midone Templates license",
    "",
    `Updated ${LICENSE_UPDATED}. Online at https://midone-ui.com/templates/license/`,
    "",
    "## In short",
    "",
    "You can:",
    "",
    list(LICENSE_SUMMARY.can),
    "",
    "You cannot:",
    "",
    list(LICENSE_SUMMARY.cannot),
    "",
    ...LICENSE_SECTIONS.flatMap((section) => [`## ${section.title}`, "", ...section.text.flatMap((p) => [p, ""])]),
  ].join("\n");
}
