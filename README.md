<p align="center">
  <img src=".github/readme/hero.webp" alt="Midone UI: the Midone look, as components you own. 36 components for React, Vue, Svelte and plain HTML." width="100%">
</p>

# Midone UI

The components of the Midone admin templates, for React, Vue, Svelte and plain HTML
(which covers Laravel Blade and Django too). Free, MIT.

Each component is a file you copy into your project and own. Its look is written in
Tailwind utilities inside that file, so you, or the AI you build with, see every class
where it is used. The only CSS is `registry/theme.css`: the colors, radius and font.

[Website and docs](https://midone-ui.com) · [Every component, live](https://midone-ui.com/docs/) · [Midone Templates](https://midone-ui.com/templates/)

## Use it

```bash
npx midone-ui add button dialog select
```

It finds out what the project is (React, Vue, Svelte, Laravel, Django or plain HTML) and
asks nothing, so it works the same typed by you or run by an AI. See
[cli/README.md](cli/README.md) for every command.

<p align="center">
  <img src=".github/readme/cli.webp" alt="npx midone-ui add writes the components, midone.css, midone.json and MIDONE.md into your project." width="100%">
</p>

## Components

<p align="center">
  <img src=".github/readme/components.webp" alt="36 components in five groups: forms, layout and data, overlays, actions, charts and maps." width="100%">
</p>

| Group | Components |
|---|---|
| Actions | Button, Menu, Pagination, Breadcrumb |
| Forms | Input, Textarea, Field, Select, Native Select, Combobox, Checkbox, Radio Group, Switch, Slider, Date Picker |
| Overlays | Dialog, Sheet, Popover, Tooltip, Toast, Command |
| Layout and data | Box, Separator, Tabs, Accordion, Table, Avatar, Badge, Alert, Progress, Scroll Area, Carousel, File Icon, Illustration |
| Charts and maps | Chart, Map |

Behavior comes from [Zag.js](https://zagjs.com), the same machine in all four stacks.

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

## Working on it

```bash
npm install
npm run dev     # the playground: every component in all four stacks, side by side
npm run sync    # after changing a spec: the four stacks and the CLI's registry
npm test        # in sync, no console errors, the four stacks render the same,
                # and the CLI sets up fresh projects that build
npm run site    # the website, at http://localhost:4330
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

The pictures in this README are made by `marketing/readme/render.mjs` from the
components' live demos on the site.

## License

MIT
