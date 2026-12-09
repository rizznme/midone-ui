// What to do to each component before comparing the stacks again, so open, checked
// and selected states are compared too, not only how things look at rest.
const nth = (page, cell, sel, i = 0) => page.locator(`${cell} ${sel}`).nth(i);

export const interactions = {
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
  tabs: [
    { label: "orders tab picked", run: (page, cell) => nth(page, cell, '[data-part="trigger"]', 1).click() },
    { label: "settings tab picked", run: (page, cell) => nth(page, cell, '[data-part="trigger"]', 2).click() },
  ],
};
