// Breadcrumb: where the page sits, the last step being the page itself. A long trail keeps
// its first step and its last ones; the steps between fold into "..." that opens them as
// a menu of links.
import { focus, item, popup } from "./_parts.js";

export const name = "breadcrumb";

export const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: `rounded-item transition-colors ${focus} hover:text-foreground`,
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100",
  more: `flex h-6 cursor-pointer items-center rounded-item px-1 transition-colors ${focus} hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground [&>svg]:size-4`,
  positioner: "z-50",
  content: `min-w-40 p-1.5 ${popup}`,
  menuItem: item,
};

export const combinations = () => [];

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
const ELLIPSIS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>';

export const snippets = (c) => `<nav data-midone="breadcrumb" aria-label="Breadcrumb">
  <ol class="${c.list}">
    <li class="${c.item}"><a href="/" class="${c.link}">Store</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><a href="/products" class="${c.link}">Products</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><span aria-current="page" class="${c.current}">Inventory</span></li>
  </ol>
</nav>

<!-- A long trail: the steps between fold into "...", opened by initBreadcrumb(nav). -->
<nav data-midone="breadcrumb" aria-label="Breadcrumb">
  <ol class="${c.list}">
    <li class="${c.item}"><a href="/" class="${c.link}">Store</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}">
      <button data-midone-part="trigger" type="button" aria-label="Show the hidden steps" class="${c.more}">${ELLIPSIS}</button>
      <div data-midone-part="positioner" class="${c.positioner}">
        <div data-midone-part="content" class="${c.content}">
          <a data-midone-part="item" data-value="/products" href="/products" class="${c.menuItem}">Products</a>
          <a data-midone-part="item" data-value="/products/shoes" href="/products/shoes" class="${c.menuItem}">Shoes</a>
        </div>
      </div>
    </li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><a href="/products/shoes/running" class="${c.link}">Running</a></li>
    <li role="presentation" aria-hidden="true" class="${c.separator}">${CHEVRON}</li>
    <li class="${c.item}"><span aria-current="page" class="${c.current}">Inventory</span></li>
  </ol>
</nav>`;
