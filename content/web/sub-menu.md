---
title: "Sub menu"
description: "The slim row of links under the main header."
weight: 11
file: ek-theme.css
css: '\.ek-subnav'
example: |
  <nav class="ek-subnav" aria-label="Section">
    <a href="#" aria-current="page">Tags</a>
    <a href="#">How links work</a>
    <a href="#">RSS</a>
  </nav>
---

**Use it** for the few pages that belong to one site, under the main header. The row at the top of this page is one.

**Do not use it** for the main sites (that is the header), or for peer areas (use the [area switch](/web/area-switch/)).

**How to build it:** in Hugo use the `ek-subnav.html` partial.

**Keyboard and screen readers:** give the `nav` an `aria-label`, and mark the current page with `aria-current="page"`. Links to other sites show ↗.
