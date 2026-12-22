// Runs in the page's own world: a shelf creates only elementsPerRow videos until it is expanded,
// so that count has to match the columns content.css gives it.
function fillRow(shelf) {
  const contents = shelf.querySelector("#contents");
  const style = getComputedStyle(contents);
  if (!contents.offsetWidth || style.display !== "grid")
    return;

  const columns = style.gridTemplateColumns.split(" ").length;
  if (shelf.polymerController.elementsPerRow !== columns)
    shelf.polymerController.elementsPerRow = columns;
}

const resizes = new ResizeObserver((entries) => {
  for (const { target } of entries)
    fillRow(target.closest("ytd-rich-shelf-renderer"));
});

// The attribute is set when a shelf appears and whenever YouTube recalculates its own count.
new MutationObserver((mutations) => {
  for (const { target } of mutations) {
    if (!target.matches("ytd-rich-shelf-renderer"))
      continue;

    const contents = target.querySelector("#contents");
    if (contents) {
      resizes.observe(contents);
      fillRow(target);
    }
  }
}).observe(document, { subtree: true, attributeFilter: ["elements-per-row"] });
