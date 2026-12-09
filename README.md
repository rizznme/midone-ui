# Midone UI

The components of the Midone admin templates, for React, Vue, Svelte and plain HTML
(which covers Laravel Blade and Django too). Free, MIT.

Each component is a file you copy into your project and own. Its look is written in
Tailwind utilities inside that file, so you, or the AI you build with, see every class
where it is used. The only CSS is `registry/theme.css`: the colors, radius and font.

## Components

Button, Input, Textarea, Switch, Checkbox, Radio Group, Tabs, Dialog, Menu, Select.
Behavior comes from [Zag.js](https://zagjs.com), the same machine in all four stacks.

## Use it

```bash
npx midone-ui add button dialog select
```

See [cli/README.md](cli/README.md).

## Working on it

```bash
npm install
npm run dev     # the playground: every component in all four stacks, side by side
npm run sync    # after changing a spec: the four stacks and the CLI's registry
npm test        # in sync, no console errors, the four stacks render the same,
                # and the CLI sets up fresh projects that build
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

## License

MIT
