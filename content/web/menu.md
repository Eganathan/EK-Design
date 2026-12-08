---
title: "Menu"
description: "A button that opens a short list of actions, with no script."
weight: 2
file: ek-components.css
css: '\.ek-menu|\.ek-caret'
example: |
  <details class="ek-menu">
    <summary class="ek-btn ek-btn-sm"><span>Download</span><span class="ek-caret" aria-hidden="true"></span></summary>
    <div class="ek-menu-list" role="menu">
      <p class="ek-menu-label">Picture</p>
      <button type="button" class="ek-menu-item" role="menuitem">Image (PNG)</button>
      <button type="button" class="ek-menu-item" role="menuitem">Image (SVG)</button>
    </div>
  </details>
---

On phones the list opens full width. Inside a small frame it can be cut off: the Tools embeds open it in the page instead.
