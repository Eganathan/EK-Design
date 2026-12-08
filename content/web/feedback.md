---
title: "Copy and save feedback"
description: "The message that confirms a copy or a save, the same everywhere."
weight: 4
file: ek-feedback.js
example: |
  <p class="ek-btns">
    <button type="button" class="ek-btn" data-ek-copy="https://design.eknath.dev/" data-ek-done="Link copied">Copy link</button>
  </p>
---

No script is needed for a copy button: `data-ek-copy` is enough. From a script use `ekCopy(text)` or `ekToast("Image saved.")`. Do not write your own copy handler.
