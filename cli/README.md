# midone-ui

Adds [Midone UI](https://github.com/rizznme/midone-ui) components to a React, Vue,
Svelte, Laravel, Django or plain HTML project. Free, MIT.

```bash
npx midone-ui add button dialog select
```

It finds out what the project is and asks nothing, so it works the same typed by you
or run by an AI. The first time, it also:

- adds Tailwind CSS 4 to a Vite project that doesn't have it,
- writes `midone.css` (the Midone colors, radius and font) next to your Tailwind stylesheet,
- writes `midone.json` (where things go) and `MIDONE.md`, which tells you, or your AI,
  how to use the components in this project.

The components are copied into your project as files you own, with their Tailwind
classes written out in them. In React, Vue and Svelte they are components; for Laravel
Blade, Django and plain HTML they are markup to copy plus a small script that starts the
ones that do something (`initDialog(el)`).

| Command | |
|---|---|
| `add <name...>` | Add components and the packages they need |
| `add --all` | Add every component |
| `init` | Only the setup |
| `list` | Every component (`--json` for scripts) |
| `guide` | Write `MIDONE.md` again |

| Option | |
|---|---|
| `--framework <react\|vue\|svelte\|vanilla>` | Instead of what it finds |
| `--dir <path>` | Where the components go |
| `--css <path>` | The stylesheet that imports Tailwind |
| `--overwrite` | Replace files that are there already (otherwise kept) |
| `--no-install` | Print the install command instead of running it |

36 components: `npx midone-ui list` shows them all, and https://midone-ui.com/docs/ shows each one live.
