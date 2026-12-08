---
title: "Cards"
description: "A clickable block for one item in a grid."
weight: 5
file: ek-library.css
css: '\.panel|\.hover-card|\.reference-card|\.reference-card-heading'
example: |
  <div class="ds-grid">
    <a class="reference-card panel hover-card" href="#">
      <div class="reference-card-heading"><h3>Bar chart</h3><span aria-hidden="true">↗</span></div>
      <p>Compare many items side by side.</p>
      <div class="tag-list"><span class="tag">charts</span></div>
    </a>
    <a class="reference-card panel hover-card" href="#">
      <div class="reference-card-heading"><h3>Tree</h3><span aria-hidden="true">↗</span></div>
      <p>Folders, breakdowns and who reports to whom.</p>
      <div class="tag-list"><span class="tag">structure</span></div>
    </a>
  </div>
---

**Use it** when each item has a title and a line of description, as on Tools and QuickRef.

**Do not use it** to box ordinary sections of a page. Separate those with headings.

**How it is built:** `panel` gives the surface, `hover-card` the lift on hover, `reference-card` the inner layout. The layout rules are in `ek-library.css`, the surface in `ek-theme.css`.

**Keyboard and screen readers:** the whole card is one link, so do not put another link or button inside it.
