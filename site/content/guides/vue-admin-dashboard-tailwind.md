---
title: Build a Vue 3 admin dashboard with Tailwind CSS 4
description: A real admin page in Vue 3 and Tailwind CSS 4, stats, a chart, a filtered orders table, from free components you own, in about fifteen minutes.
published: 2026-12-24
order: 1
---

An admin dashboard is mostly the same few pieces done well: a card for each number, a chart for the trend, a table you can filter, and fields that behave. This guide builds one in Vue 3 with Tailwind CSS 4 from [Midone UI](/components/)'s free components, which land in your project as plain `.vue` files you can change.

## 1. A Vue project with Tailwind

Any Vite Vue 3 project works. If you are starting fresh:

```sh
npm create vite@latest admin -- --template vue-ts
cd admin && npm install
```

You don't need to set Tailwind up first: when the project has none, the CLI adds Tailwind CSS 4 for you.

## 2. Add the pieces

```sh
npx midone-ui add box badge button chart table select date-picker tabs
```

The first run also writes `midone.css` (the colors, corners and shadows), `midone.json` (where the components live) and `MIDONE.md`, the rules for whoever builds on the project next, you or your AI.

## 3. The numbers

A `Box` is Midone's card. Put the day's figures in a row of them, with a `Badge` for the change:

```vue
<Box raised="single">...</Box>
<Badge variant="success">Paid</Badge>
```

Keep each card to one number and one line under it. If a number needs a paragraph to explain, it belongs on its own page.

## 4. The trend

`Chart` draws line, area, bar and doughnut charts in the theme's colors, and follows dark mode:

```vue
<Chart type="area" :labels="months" :series="[{ label: 'Sales', data: sales }]" prefix="$" />
```

One chart per question. Revenue by month is one chart; revenue and orders and visitors on three axes is three.

## 5. The table, filtered

The orders table with a `Select` and a `DatePicker` over it:

```vue
<Select v-model="plan" label="Plan" placeholder="Pick a plan" :items="items" name="plan" />
<DatePicker v-model="date" label="Delivery date" min="2026-12-01" locale="id-ID" name="delivery_date" />
<Table :columns="columns" :rows="orders" variant="boxed"><template #cell-total="{ row }">{{ money(row.total) }}</template></Table>
```

The filters are ordinary `v-model`s: compute the rows from them and the table follows. Both fields also have a `name`, so when the filtering should happen on the server, the same fields go in a form and send their values with it.

## 6. More than one view

When the page grows (Overview, Orders, Settings), put the views in `Tabs` rather than making the page longer:

```vue
<Tabs :items="[{ value: 'overview', label: 'Overview' }]"><template #overview>...</template></Tabs>
```

## Dark mode and themes

Dark mode is the `dark` class on `<html>`; a color theme is `data-theme` on `<html>` (midnight, sky, cyan, indigo or graphite). Every component follows both, so the toggle is one line of your own.

## Where to go from here

- Each component's page has its props, its keys and when not to use it: start from [Table](/docs/table/) and [Chart](/docs/chart/).
- [Blocks](/blocks/) are bigger pieces made from the same components, live, to copy.
- If you would rather start from a whole dashboard, the [Midone templates](/templates/) are this, finished: 45 pages in Vue, React, Svelte, HTML and Laravel.
