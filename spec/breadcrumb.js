// Breadcrumb: where the page sits, the last step being the page itself.
import { focus } from "./_parts.js";

export const name = "breadcrumb";

export const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: `rounded-item transition-colors ${focus} hover:text-foreground`,
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5",
};

export const combinations = () => [];

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

export const snippets = (c) => `<nav data-midone="breadcrumb" aria-label="Breadcrumb">
  <ol class="${c.list}">
    <li class="${c.item}"><a href="/" class="${c.link}">Store</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><a href="/products" class="${c.link}">Products</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><span aria-current="page" class="${c.current}">Inventory</span></li>
  </ol>
</nav>`;
