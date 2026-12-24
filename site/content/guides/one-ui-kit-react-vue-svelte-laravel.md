---
title: One UI kit for React, Vue, Svelte and Laravel Blade
description: How to keep one look across projects in different stacks, React, Vue, Svelte and server-rendered Blade or Django, without rebuilding the components each time.
published: 2026-12-24
order: 3
---

Agencies and product teams rarely live in one stack. The client portal is React, the internal tool is Vue, the marketing pages are Laravel Blade, and someone is trying Svelte. Each project ends up with its own button, its own date picker, its own idea of the brand, and keeping them alike is work nobody has time for.

## The usual answers, and their catch

- **A component library per stack.** Each looks a little different, has different props, and behaves differently on the keyboard.
- **Web components.** One build for every stack, but styling them from outside is awkward, server rendering is limited, and they feel foreign in each framework.
- **Copying classes by hand.** Works until the third project.

## One source, four outputs

[Midone UI](/components/) takes another route: every component is written once and comes out as idiomatic files for each stack, a `.tsx` for React, a `.vue` for Vue, a `.svelte` for Svelte, and plain HTML with a small script for everything server-rendered (Laravel Blade, Django templates, plain pages). The classes are the same in all four, so they look the same; the behavior comes from the same [zag.js](https://zagjs.com) state machines, so the keys and the screen reader work the same.

The command is the same everywhere; the CLI reads the project and writes the right files:

```sh
npx midone-ui add button dialog select
```

## Laravel Blade and Django

For server-rendered pages the components are HTML to copy and a script that brings them to life. Each comes with a `<name>.html` (the markup) and, for those that do something, a `<name>.js`: `initDialog(el)` for each `[data-midone="dialog"]`. The scripts import zag.js packages, so the page's JavaScript is built with Vite, which is Laravel's default already.

## Keeping them in step

Because the files are yours, a project can change a component. When you want a change everywhere, make it once in the look (the colors, corners and shadows in `midone.css`) and every stack follows; component files you haven't touched can be added again with `--overwrite`.

## When this is worth it

- You build in more than one stack, or will.
- Your projects should look like one brand.
- Keyboard and screen reader behavior should be the same everywhere, not three different bugs.

If you only ever build in React, a React-only kit is fine. If you build in two or more, one source pays for itself the second time.

For whole apps in every stack, the [Midone and Kez templates](/templates/) are built from these same components in Vue, React, Svelte, HTML and Laravel.
