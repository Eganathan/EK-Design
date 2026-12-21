---
title: "Command line"
description: "One command to run, on its own line, with Copy."
weight: 21
file: ek-product.css
css: '\.ek-command|\.ek-command-note'
example: |
  <div class="ek-product">
    <div class="ek-command"><code id="ds-cmd">curl -fsSL https://example.com/install.sh | sudo bash</code><button type="button" class="ek-btn ek-btn-sm" data-ek-copy="#ds-cmd" data-ek-done="Command copied">Copy</button></div>
    <p class="ek-command-note">On a Linux server, as root.</p>
  </div>
---

**Use it** when one command does the job. For longer code, use a [code block](/web/code-blocks/).

**Say where to run it** in the note under it.
