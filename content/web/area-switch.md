---
title: "Area switch"
description: "Peer areas of one site, with an optional back button."
weight: 10
file: ek-theme.css
css: '\.ek-areabar|\.ek-back|\.ek-areas|\.ek-area'
example: |
  <div class="ek-areabar">
    <a class="ek-back" href="#" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg></a>
    <nav class="ek-areas" aria-label="Areas">
      <a class="ek-area" href="#" aria-current="page"><span class="ek-area-title">Cheatsheets<span class="ek-area-count">24</span></span></a>
      <a class="ek-area" href="#"><span class="ek-area-title">Skills<span class="ek-area-count">9</span></span></a>
    </nav>
  </div>
---

**Use it** when a site has two or three peer areas, such as Cheatsheets and Skills.

**Do not use it** for actions, for filters, or for more areas than fit on one line of a phone.

**How to build it:** in Hugo use the `ek-area-switch.html` partial instead of writing the markup.

**Keyboard and screen readers:** the areas are ordinary links with a focus ring, and the current one carries `aria-current="page"`. The back button needs an `aria-label` saying where it goes.
