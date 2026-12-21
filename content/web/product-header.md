---
title: "Product header"
description: "The top bar of one product: its name, its own pages and a theme button."
weight: 19
file: ek-product.css
css: '\.ek-bar|\.ek-product a\.ek-bar-brand|\.ek-product \.ek-bar'
example: |
  <div class="ek-product">
    <header class="ek-bar"><div class="ek-wrap">
      <a class="ek-bar-brand" href="#"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="ds-mark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7cfa"/><stop offset=".55" stop-color="#3b44c4"/><stop offset="1" stop-color="#2a1f6e"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#ds-mark)"/><g fill="none" stroke-linecap="round" stroke-width="5.5"><path d="M9 46C9 16 55 16 55 46" stroke="#fff"/><path d="M19 46c0-17 26-17 26 0" stroke="#ffd58a"/><path d="M28.500 46c0-5 7-5 7 0" stroke="#fff"/></g></svg>Sethu</a>
      <nav aria-label="Sethu"><a href="#" aria-current="page">Guide</a><a href="#">API</a><a href="#">GitHub</a></nav>
      <div class="ek-bar-end"><a class="ek-btn ek-btn-sm ek-btn-primary" href="#">Install</a></div>
    </div></header>
  </div>
---

**Use it** on a product's own address, such as a landing page and its guide.

**Do not use it** on the eknath.dev sites: they share the [site header](/web/header/).

**How it is built:** `ek-product` on `<body>` gives the page its base styles. The theme button is any button with `data-ek-theme-toggle`, and `ek-product.js` runs it.

**Keyboard and screen readers:** give the `nav` a label, and mark the current page with `aria-current="page"`.
