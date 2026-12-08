---
title: "Article pieces"
description: "Contents list, code with a copy button, and tables that scroll."
weight: 8
file: ek-theme.css
css: '\.toc|\.copy-code|\.table-scroll'
example: |
  <details class="toc" open><summary>On this page</summary><nav><ul><li><a href="#">Install</a></li><li><a href="#">Use</a></li></ul></nav></details>
  <div class="prose">
    <pre><code>npm run theme:sync</code></pre>
    <table><thead><tr><th>Site</th><th>Address</th></tr></thead><tbody><tr><td>Tools</td><td>tools.eknath.dev</td></tr></tbody></table>
  </div>
---

**Use it** in long reading pages.

**How it works:** write plain Markdown. The shared script adds the Copy button to code and wraps tables so they scroll on a phone. On screens up to 900 px the contents list starts closed.

**Keyboard and screen readers:** a scrolling table can be focused and is labelled.
