---
title: "Search box"
description: "Filters a list as you type. Pressing / jumps to it."
weight: 4
file: ek-theme.css
css: '\.search-box'
example: |
  <label class="search-box">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>
    <input type="search" aria-label="Search the tools" placeholder="Search the tools…" autocomplete="off">
    <kbd>/</kbd>
  </label>
---

**Use it** above a list long enough to hunt through, such as tools, cheatsheets or projects.

**Do not use it** for a short list that fits on one screen.

**How to wire it:** put `data-search` on the input and the shared script makes `/` jump to it. The filtering itself is the page's own code. The search box on [all web components](/web/) is a working one.

**Keyboard and screen readers:** the input needs an `aria-label` that says what is searched. Say how many results are left in a status region.
