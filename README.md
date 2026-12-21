<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/home-light.webp">
    <img src=".github/readme/home-dark.webp" alt="midone-ui.com: a rail with every component, block and template on the left, and a carousel of Kez and the Midone templates." width="100%">
  </picture>
</p>

# Midone UI

The components of the Midone admin templates, for React, Vue, Svelte and plain HTML
(which covers Laravel Blade and Django too). Free, MIT.

Each component is a file you copy into your project and own. Its look is written in
Tailwind utilities inside that file, so you, or the AI you build with, see every class
where it is used. The only CSS is `registry/theme.css`: the colors, radius and font.

[Website](https://midone-ui.com) · [Components](https://midone-ui.com/components/) · [Blocks](https://midone-ui.com/blocks/) · [Mockups](https://midone-ui.com/mockups/) · [Installation](https://midone-ui.com/docs/start/) · [Midone Templates](https://midone-ui.com/templates/)

## Use it

```bash
npx midone-ui add button dialog select
npx midone-ui add --all
```

It finds out what the project is (React, Vue, Svelte, Laravel, Django or plain HTML) and
asks nothing, so it works the same typed by you or run by an AI. See
[cli/README.md](cli/README.md) for every command.

<p align="center">
  <img src=".github/readme/cli.webp" alt="npx midone-ui add writes the components, midone.css, midone.json and MIDONE.md into your project." width="100%">
</p>

## 38 components

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/components-light.webp">
    <img src=".github/readme/components-dark.webp" alt="The components page: every component live in a card, by group." width="100%">
  </picture>
</p>

| Group | Components |
|---|---|
| Actions | Button, Menu, Pagination, Breadcrumb |
| Forms | Input, Textarea, Field, Select, Native Select, Combobox, Checkbox, Radio Group, Switch, Slider, Date Picker |
| Overlays | Dialog, Sheet, Popover, Tooltip, Toast, Command, Floating Panel |
| Layout and data | Box, Separator, Tabs, Accordion, Table, Avatar, Badge, Alert, Progress, Timeline, Scroll Area, Carousel, File Icon, Illustration |
| Charts and maps | Chart, Map |

Every card on the site is the real component. Open one for its code in all four stacks.
Behavior comes from [Zag.js](https://zagjs.com), the same machine in every stack.

## 21 blocks

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/blocks-light.webp">
    <img src=".github/readme/blocks-dark.webp" alt="The blocks page: AI chat and agent blocks running live." width="100%">
  </picture>
</p>

Pieces of a screen made from the components, running live: agents at work, a voice
assistant, a prompt box, a call recap, answers compared side by side and more. One command
adds a block and the components it uses:

```bash
npx midone-ui add agent-runs
```

## Mockups

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/mockups-light.webp">
    <img src=".github/readme/mockups-dark.webp" alt="The mockups page: phones, a laptop, product covers and feature banners." width="100%">
  </picture>
</p>

Pictures for covers, banners and product pages, made as React components: phones, a
laptop (one, or two back to back), product covers and feature banners. Pass your screens
and change the angle or the metal with a prop. Their files are on each mockup's page.

## Four stacks, one look

<p align="center">
  <img src=".github/readme/stacks.webp" alt="The same Button in React, Vue, Svelte and plain HTML." width="100%">
</p>

In React, Vue and Svelte they are components. For Laravel Blade, Django and plain HTML
they are markup to copy plus a small script that starts the ones that do something
(`initDialog(el)`). The tests check that every stack renders the same DOM.

## Working with AI

The CLI writes `MIDONE.md` into your project: how to use each component, which colour
tokens to keep to. Claude Code, Cursor, Codex and Copilot read it, so the pages they write
look like the rest.

## Midone Templates

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/template-light.webp">
    <img src=".github/readme/template-dark.webp" alt="A template's page on midone-ui.com, with its pictures and the price." width="100%">
  </picture>
</p>

The whole Midone admin, 45 pages in four themes, light and dark, built from these
components, in Vue, React, Svelte, HTML and Laravel. One payment gets all five:
[midone-ui.com/templates](https://midone-ui.com/templates/).

## Working on it

```bash
npm install
npm run dev     # the playground: every component in all four stacks, side by side
npm run sync    # after changing a spec: the four stacks and the CLI's registry
npm test        # in sync, no console errors, the four stacks render the same,
                # and the CLI sets up fresh projects that build
npm run site    # the website, at http://localhost:4330 (light and dark: the top bar's button)
```

### How a component is made

- `spec/<name>.js` holds its classes, once. `npm run sync` writes them as plain text
  into `registry/{react,vue,svelte,vanilla}/`, between `@midone-classes` and `@end`.
  Change classes in the spec, never in those files.
- The sync refuses classes that clash (`shadow-md/5` and `shadow-none` together):
  plain HTML only joins classes, so they must work without tailwind-merge.
- `registry/vanilla/` is for plain HTML, Blade and Django: markup to copy
  (`<name>.html`, written from the spec) and, for components that do something, a
  script that starts them (`initDialog(el)`). Options are plain HTML where there is
  one (`name`, `value`, `checked`, `disabled` on inputs), `data-*` otherwise.
- `tests/run.mjs` renders every component in each stack, acts on it (`tests/interactions.mjs`),
  and fails when any stack's DOM differs from React's: tags, classes, `data-*`, `aria-*`.

### The site's pictures

- Mockups in the galleries and on the template pages are pictures, so phones do not run
  out of graphics memory: after changing a mockup, run `node scripts/mockup-shots.mjs`
  with the site running.
- The screenshots in this README come from `node marketing/readme/shots.mjs`, also with
  the site running; `cli.webp` and `stacks.webp` from `marketing/readme/render.mjs`.

## License

MIT
