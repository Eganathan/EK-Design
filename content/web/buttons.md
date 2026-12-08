---
title: "Buttons"
description: "One button with a few variants. Use it for every action."
weight: 1
file: ek-components.css
css: '\.ek-btn|\.ek-btns'
example: |
  <p class="ek-btns">
    <button type="button" class="ek-btn ek-btn-primary">Primary</button>
    <button type="button" class="ek-btn">Default</button>
    <button type="button" class="ek-btn ek-btn-quiet">Quiet</button>
    <button type="button" class="ek-btn" aria-pressed="true">Pressed</button>
    <button type="button" class="ek-btn" disabled>Disabled</button>
  </p>
  <p class="ek-btns">
    <button type="button" class="ek-btn ek-btn-sm">Small</button>
    <button type="button" class="ek-btn">Normal</button>
    <button type="button" class="ek-btn ek-btn-lg">Large</button>
    <button type="button" class="ek-btn ek-btn-icon" aria-label="Add"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
  </p>
---

**Use it** for anything that does something: save, copy, open a panel. A link that should look like a button takes the same classes.

**Do not use it** for ordinary links inside text, or to switch between areas of a site: that is the [area switch](/web/area-switch/).

**Which variant:** one primary button per view, for the main action. Default for the rest. Quiet for actions that should not draw the eye. `aria-pressed="true"` for an option that is on.

**Keyboard and screen readers:** a `<button>` works with Enter and Space and shows a focus ring. An icon-only button needs an `aria-label`. All sizes are at least 30 px tall.

**Known gap:** the small colour and movement transitions are not switched off for people who ask for reduced motion.
