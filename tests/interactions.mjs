// What to do to each component before comparing the stacks again, so open, checked
// and selected states are compared too, not only how things look at rest.
const nth = (page, cell, sel, i = 0) => page.locator(`${cell} ${sel}`).nth(i);

export const interactions = {
  "pin-input": [
    { label: "three digits typed", run: async (page, cell) => { await nth(page, cell, '[data-part="input"]').click(); await page.keyboard.type("482"); } },
  ],
  rating: [
    { label: "two stars picked", run: async (page, cell) => { await nth(page, cell, '[data-part="item"]', 1).click(); await page.mouse.move(0, 0); } },
  ],
  "tags-input": [
    { label: "a tag added", run: async (page, cell) => { await nth(page, cell, '[data-part="input"]').fill("Urgent"); await page.keyboard.press("Enter"); } },
    { label: "the first tag removed", run: (page, cell) => nth(page, cell, '[data-part="item-delete-trigger"]').click() },
  ],
  "number-input": [
    { label: "one up", run: (page, cell) => nth(page, cell, '[data-part="increment-trigger"]').click() },
  ],
  "toggle-group": [
    { label: "board picked", run: (page, cell) => nth(page, cell, '[data-part="item"]', 1).click() },
    { label: "italic added", run: (page, cell) => nth(page, cell, '[data-part="item"]', 4).click() },
  ],
  steps: [
    { label: "back to the first step", run: (page, cell) => nth(page, cell, '[data-part="trigger"]').click() },
  ],
  switch: [
    { label: "first one switched on", run: (page, cell) => nth(page, cell, '[data-part="control"]').click() },
    { label: "second one switched off", run: (page, cell) => nth(page, cell, '[data-part="control"]', 1).click() },
  ],
  checkbox: [
    { label: "first box checked", run: (page, cell) => nth(page, cell, '[data-scope="checkbox"][data-part="control"]').click() },
    { label: "indeterminate box clicked", run: (page, cell) => nth(page, cell, '[data-scope="checkbox"][data-part="control"]', 2).click() },
    { label: "yearly picked", run: (page, cell) => nth(page, cell, '[data-scope="radio-group"][data-part="item"]', 1).click() },
    { label: "large picked", run: (page, cell) => nth(page, cell, '[data-scope="radio-group"][data-part="item"]', 5).click() },
  ],
  // Each waits out the roll (and a column closing) before the stacks are compared.
  "elastic-slider": [
    {
      label: "three steps right with the keys",
      run: async (page, cell) => {
        await page.locator(`${cell} [role="slider"]`).focus();
        for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight");
        await page.locator(`${cell} [role="slider"]`).blur();
        await page.waitForTimeout(250);
      },
    },
  ],
  "range-histogram": [
    {
      label: "the low thumb to the high one's limit, End",
      run: async (page, cell) => {
        await page.locator(`${cell} [role="slider"]`).first().focus();
        await page.keyboard.press("End");
        await page.waitForTimeout(300);
      },
    },
  ],
  "image-compare": [
    {
      label: "the line to the left edge, Home",
      run: async (page, cell) => {
        await page.waitForTimeout(1300);
        await page.locator(`${cell} [role="slider"]`).focus();
        await page.keyboard.press("Home");
        await page.waitForTimeout(250);
      },
    },
  ],
  calendar: [
    { label: "next month", run: async (page, cell) => page.locator(`${cell} button[aria-label="Next month"]`).click(), after: async (page, cell) => page.locator(`${cell} button[aria-label="Previous month"]`).click() },
    { label: "the list view", run: async (page, cell) => page.locator(`${cell} button`, { hasText: "List" }).click(), after: async (page, cell) => page.locator(`${cell} button`, { hasText: "Month" }).click() },
    {
      label: "arrows and Enter open the day's events",
      keepFocus: true,
      run: async (page, cell) => {
        await page.locator(`${cell} [role="grid"]`).focus();
        await page.keyboard.press("ArrowLeft");
        await page.keyboard.press("ArrowUp");
        await page.keyboard.press("ArrowUp");
        await page.keyboard.press("Enter");
      },
      after: async (page) => page.keyboard.press("Escape"),
    },
    { label: "+2 more", run: async (page, cell) => page.locator(`${cell} button`, { hasText: "more" }).first().click(), after: async (page) => page.mouse.click(5, 5) },
  ],
  "hold-to-confirm": [
    {
      label: "held with Space until it is done",
      run: async (page, cell) => {
        await page.locator(`${cell} button`).focus();
        await page.keyboard.down(" ");
        await page.waitForTimeout(1500);
        await page.keyboard.up(" ");
        await page.waitForTimeout(350);
      },
    },
  ],
  "animated-number": [
    {
      label: "two more: 98 to 100, a place added",
      run: async (page, cell) => {
        await page.locator(`${cell} [aria-label="One more"]`).click();
        await page.locator(`${cell} [aria-label="One more"]`).click();
        await page.waitForTimeout(1100);
      },
    },
    {
      label: "next total twice: $1,310.25 to $998.40, a place and a comma gone",
      run: async (page, cell) => {
        await page.locator(`${cell} button`, { hasText: "Next total" }).click();
        await page.locator(`${cell} button`, { hasText: "Next total" }).click();
        await page.waitForTimeout(1100);
      },
    },
  ],
  "floating-panel": [
    {
      label: "open",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="floating-panel"][data-part="trigger"]').click(),
      after: (page, cell) => nth(page, cell, '[data-scope="floating-panel"][data-part="close-trigger"]').click(),
    },
    {
      label: "minimized",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="floating-panel"][data-part="trigger"]').click();
        await page.waitForTimeout(200);
        await nth(page, cell, '[data-scope="floating-panel"][data-part="stage-trigger"][data-stage="minimized"]').click();
      },
      after: (page, cell) => nth(page, cell, '[data-scope="floating-panel"][data-part="close-trigger"]').click(),
    },
  ],
  dialog: [
    {
      label: "open",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "closed by its Cancel button",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(200);
        await page.locator(`${cell} [data-part="content"] button`, { hasText: "Cancel" }).click();
      },
    },
  ],
  menu: [
    {
      label: "open, second item highlighted",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.keyboard.press("ArrowDown");
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "item picked, closed",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="item"]', 1).click();
      },
    },
    {
      label: "a checkbox ticked, still open",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="item"][role="menuitemcheckbox"]').click();
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "a radio item picked, still open",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="item"][role="menuitemradio"]', 1).click();
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "submenu opened",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="trigger-item"]').hover();
        await page.waitForTimeout(400);
      },
      after: async (page) => { await page.keyboard.press("Escape"); await page.keyboard.press("Escape"); await page.mouse.move(0, 0); },
    },
    {
      label: "submenu item picked, all closed",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="trigger-item"]').hover();
        await page.waitForTimeout(400);
        await page.locator(`${cell} [data-scope="menu"][data-part="content"][data-state="open"] [data-part="item"]`).last().click();
        await page.mouse.move(0, 0);
      },
    },
  ],
  "context-menu": [
    {
      label: "opened at the pointer",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-midone="context-menu"]').click({ button: "right" }),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "submenu opened",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-midone="context-menu"]').click({ button: "right" });
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="trigger-item"]').hover();
        await page.waitForTimeout(400);
      },
      after: async (page) => { await page.keyboard.press("Escape"); await page.keyboard.press("Escape"); await page.mouse.move(0, 0); },
    },
    {
      label: "item picked, closed",
      run: async (page, cell) => {
        await nth(page, cell, '[data-midone="context-menu"]').click({ button: "right" });
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="item"]', 1).click();
      },
    },
  ],
  menubar: [
    {
      label: "file opened",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "hover moves the open menu to edit",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]', 1).hover();
        await page.waitForTimeout(200);
      },
      after: async (page) => { await page.keyboard.press("Escape"); await page.mouse.move(0, 0); },
    },
    {
      label: "the right arrow goes along the bar",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(200);
        await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(200);
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "a radio picked in view",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]', 2).click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="menu"][data-part="item"][role="menuitemradio"]', 1).click();
      },
      after: (page) => page.keyboard.press("Escape"),
    },
  ],
  splitter: [
    {
      label: "moved with the keyboard",
      keepFocus: true,
      run: async (page, cell) => { await nth(page, cell, '[data-part="resize-trigger"]').focus(); await page.keyboard.press("ArrowRight"); },
    },
  ],
  breadcrumb: [
    {
      label: "folded steps opened, first highlighted",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="menu"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.keyboard.press("ArrowDown");
      },
      after: (page) => page.keyboard.press("Escape"),
    },
  ],
  command: [
    {
      label: "open, first item highlighted",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "typed, filtered, moved down past the disabled one",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.keyboard.type("o");
        await page.keyboard.press("ArrowDown");
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "nothing matches",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.keyboard.type("zzz");
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "narrowed to People by its chip",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[aria-label="Search in"] button', 1).click();
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "See all on Pages, then Backspace back to every group",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[role="group"]:not([hidden]) button[tabindex="-1"]').click();
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Backspace");
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "picked with Enter, closed",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Enter");
      },
    },
  ],
  select: [
    {
      label: "open",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="select"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "yearly picked",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="select"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await nth(page, cell, '[data-scope="select"][data-part="item"]', 1).click();
      },
    },
  ],
  alert: [{ label: "first one closed", run: (page, cell) => nth(page, cell, '[data-part="close"]').click() }],
  accordion: [
    { label: "first one closed, second opened", run: async (page, cell) => { await nth(page, cell, '[data-part="item-trigger"]').click(); await nth(page, cell, '[data-part="item-trigger"]', 1).click(); } },
    { label: "boxed: two open at once", run: async (page, cell) => { await nth(page, cell, '[data-part="item-trigger"]', 3).click(); await nth(page, cell, '[data-part="item-trigger"]', 4).click(); } },
  ],
  popover: [
    {
      label: "popover open",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="popover"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "tooltip shown on hover",
      keepFocus: true,
      // A pointer that travels onto it, as a hand does: Zag waits for movement, not a jump.
      run: async (page, cell) => {
        const t = nth(page, cell, '[data-scope="tooltip"][data-part="trigger"]');
        await t.scrollIntoViewIfNeeded();
        const box = await t.boundingBox();
        await page.mouse.move(box.x - 30, box.y + box.height / 2);
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
        await page.waitForTimeout(600);
      },
      after: (page) => page.mouse.move(0, 0, { steps: 4 }),
    },
  ],
  sheet: [
    {
      label: "open",
      keepFocus: true,
      run: (page, cell) => nth(page, cell, '[data-scope="dialog"][data-part="trigger"]').click(),
      after: (page) => page.keyboard.press("Escape"),
    },
  ],
  slider: [
    { label: "moved by keys", run: async (page, cell) => { await nth(page, cell, '[data-part="thumb"]').focus(); for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowRight"); await page.keyboard.press("PageUp"); } },
  ],
  pagination: [
    { label: "next page", run: (page, cell) => nth(page, cell, '[data-part="next-trigger"]').click() },
    { label: "page 5", run: (page, cell) => page.locator(`${cell} [data-part="item"]`, { hasText: /^5$/ }).click() },
  ],
  "scroll-area": [
    { label: "scrolled down", run: async (page, cell) => { await page.locator(`${cell} [data-part="viewport"]`).evaluate((el) => (el.scrollTop = 200)); await page.waitForTimeout(800); } },
  ],
  toast: [
    {
      label: "a toast shown",
      run: async (page, cell) => { await page.locator(`${cell} button`, { hasText: "Notify" }).click(); await page.waitForTimeout(300); },
      after: async (page, cell) => { await page.locator(`${cell} [data-part="close-trigger"]`).first().click(); await page.waitForTimeout(600); },
    },
    {
      label: "a message with a picture and an action shown",
      run: async (page, cell) => { await page.locator(`${cell} button`, { hasText: "Message" }).click(); await page.waitForTimeout(300); },
      after: async (page, cell) => { await page.locator(`${cell} [data-part="close-trigger"]`).first().click(); await page.waitForTimeout(600); },
    },
  ],
  combobox: [
    {
      label: "typed, list narrowed",
      keepFocus: true,
      run: async (page, cell) => { await nth(page, cell, '[data-part="input"]').click(); await page.keyboard.type("ba"); await page.waitForTimeout(200); },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "nothing matches",
      keepFocus: true,
      run: async (page, cell) => { await nth(page, cell, '[data-part="input"]').fill("zz"); await page.waitForTimeout(200); },
      after: async (page, cell) => { await page.keyboard.press("Escape"); await nth(page, cell, '[data-part="input"]').fill(""); },
    },
    {
      label: "Surabaya picked",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="combobox"][data-part="trigger"]').click();
        await page.waitForTimeout(150);
        await page.locator(`${cell} [data-part="item"]`, { hasText: "Surabaya" }).first().click();
      },
    },
  ],
  "date-picker": [
    {
      label: "open",
      keepFocus: true,
      run: async (page, cell) => { await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]').click(); await page.waitForTimeout(200); },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "next month",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]').click();
        await page.waitForTimeout(200);
        await page.locator(`${cell} [data-part="next-trigger"]:visible`).first().click();
        await page.waitForTimeout(150);
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "month view",
      keepFocus: true,
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]', 1).click();
        await page.waitForTimeout(200);
        await page.locator(`${cell} [data-part="view-trigger"]:visible`).first().click();
        await page.waitForTimeout(150);
      },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "the 28th picked",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]', 1).click();
        await page.waitForTimeout(200);
        await page.locator(`${cell} [data-part="table-cell-trigger"]:visible:not([data-outside-range])`, { hasText: /^28$/ }).first().click();
      },
    },
    {
      label: "range: open on its week",
      keepFocus: true,
      run: async (page, cell) => { await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]', 2).click(); await page.waitForTimeout(200); },
      after: (page) => page.keyboard.press("Escape"),
    },
    {
      label: "range: the 3rd to the 9th picked",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]', 2).click();
        await page.waitForTimeout(200);
        const day = (d) => page.locator(`${cell} [data-part="table-cell-trigger"]:visible:not([data-outside-range])`, { hasText: new RegExp(`^${d}$`) }).first();
        await day(3).click();
        await day(9).click();
      },
    },
    {
      label: "range: the Last month preset",
      run: async (page, cell) => {
        await nth(page, cell, '[data-scope="date-picker"][data-part="trigger"]', 2).click();
        await page.waitForTimeout(200);
        await page.locator(`${cell} [data-part="preset-trigger"]:visible`, { hasText: "Last month" }).first().click();
      },
    },
  ],
  map: [
    {
      label: "a marker opened",
      run: async (page, cell) => { await page.locator(`${cell} [data-midone-part="marker"]`).first().click({ force: true }); await page.waitForTimeout(200); },
      after: async (page, cell) => { await page.locator(`${cell} [data-midone-part="marker"]`).first().click({ force: true }); },
    },
  ],
  carousel: [
    { label: "next slide", run: async (page, cell) => { await nth(page, cell, '[data-part="next-trigger"]').click(); await page.waitForTimeout(600); } },
    { label: "third pill", run: async (page, cell) => { await nth(page, cell, '[data-part="indicator"]', 2).click(); await page.waitForTimeout(600); } },
  ],
  tabs: [
    { label: "orders tab picked", run: (page, cell) => nth(page, cell, '[data-part="trigger"]', 1).click() },
    { label: "settings tab picked", run: (page, cell) => nth(page, cell, '[data-part="trigger"]', 2).click() },
  ],
};
