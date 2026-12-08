---
title: "Menu"
description: "A button that opens a short list of actions, with no script."
weight: 2
file: ek-components.css
css: '\.ek-menu|\.ek-caret'
example: |
  <details class="ek-menu">
    <summary class="ek-btn ek-btn-sm"><span>Download</span><span class="ek-caret" aria-hidden="true"></span></summary>
    <div class="ek-menu-list">
      <p class="ek-menu-label">Picture</p>
      <button type="button" class="ek-menu-item">Image (PNG)</button>
      <button type="button" class="ek-menu-item">Image (SVG)</button>
    </div>
  </details>
---

**Use it** for several actions of one kind that would crowd a toolbar, such as download formats.

**Do not use it** to pick a value in a form (use a list), or for one or two actions (show the buttons).

**Keyboard and screen readers:** Enter or Space on the button opens and closes it, and Tab moves through the items. It is a plain disclosure, so do not add `role="menu"`: that tells a screen reader to expect arrow keys, which do not work here.

**Known gaps:** Escape and a click outside do not close it unless the page adds that. Tools adds it, and also still sets `role="menu"`. Inside a small frame the list can be cut off; Tools embeds open it in the page instead.
