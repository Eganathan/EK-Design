---
title: "Copy and save feedback"
description: "The message that confirms a copy or a save, the same everywhere."
weight: 9
file: ek-feedback.js
example: |
  <p class="ek-btns">
    <button type="button" class="ek-btn" data-ek-copy="https://design.eknath.dev/" data-ek-done="Link copied">Copy link</button>
  </p>
---

**Use it** after every copy or save, so the person knows it happened.

**Do not use it** for errors in a form (say it next to the field), or for anything someone must act on: it disappears after a few seconds.

**How to call it:** for a copy button, `data-ek-copy` is enough. From a script use `ekCopy(text)` or `ekToast("Image saved.")`. Do not write your own copy handler. Say what happened in the past tense, such as "Link copied"; a failure says what to do next.

**Keyboard and screen readers:** the message is a polite status region. The region is created with the first message, so some screen readers may miss that first one. This has not been tested with a screen reader.
