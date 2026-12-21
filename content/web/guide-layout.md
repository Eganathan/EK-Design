---
title: "Guide layout"
description: "A list of pages beside a page written in plain Markdown."
weight: 25
file: ek-product.css
css: '\.ek-doc|\.ek-product \.ek-doc'
example: |
  <div class="ek-product">
    <div class="ek-doc">
      <nav class="ek-doc-nav" aria-label="Guide"><strong>Start</strong><a href="#" aria-current="page">Install</a><a href="#">First steps</a></nav>
      <article class="ek-doc-body"><h2>Install</h2><p>Run <code>sethu version</code> to check.</p><pre><code>sethu version</code></pre></article>
    </div>
  </div>
---

**Use it** for a product's guide when the pages are ordinary Markdown turned into HTML, as on GitHub Pages.

**How it is built:** `ek-doc` holds `ek-doc-nav` and `ek-doc-body`. `ek-product.js` adds a Copy button to every code block. On a phone the list moves under the page.
