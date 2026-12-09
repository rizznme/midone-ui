// Breadcrumb: where the page sits, the last step being the page itself.
export const name = "breadcrumb";

export const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-foreground/70",
  item: "inline-flex items-center",
  link: "rounded-md outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/15",
  current: "font-medium text-foreground",
  separator: "flex opacity-60 [&>svg]:size-3.5",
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
