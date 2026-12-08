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

One primary button per view. A link that looks like a button takes the same classes.
