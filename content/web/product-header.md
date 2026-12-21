---
title: "Product header"
description: "The top bar of one product: its name, its own pages and a theme button."
weight: 19
file: ek-product.css
css: '\.ek-bar|\.ek-product a\.ek-bar-brand|\.ek-product \.ek-bar'
example: |
  <div class="ek-product">
    <header class="ek-bar"><div class="ek-wrap">
      <a class="ek-bar-brand" href="#"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#3b5cdb"/><path d="M4 22q12-16 24 0M4 22h24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>Sethu</a>
      <nav aria-label="Sethu"><a href="#" aria-current="page">Guide</a><a href="#">API</a><a href="#">GitHub</a></nav>
      <div class="ek-bar-end"><a class="ek-btn ek-btn-sm ek-btn-primary" href="#">Install</a></div>
    </div></header>
  </div>
---

**Use it** on a product's own address, such as a landing page and its guide.

**Do not use it** on the eknath.dev sites: they share the [site header](/web/header/).

**How it is built:** `ek-product` on `<body>` gives the page its base styles. The theme button is any button with `data-ek-theme-toggle`, and `ek-product.js` runs it.

**Keyboard and screen readers:** give the `nav` a label, and mark the current page with `aria-current="page"`.
