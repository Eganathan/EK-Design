---
title: "Fields"
description: "Text inputs, lists, tick boxes and a fold for rare options."
weight: 3
file: ek-components.css
css: '\.ek-field|\.ek-input|\.ek-select|\.ek-textarea|\.ek-hint|\.ek-choice|\.ek-more'
example: |
  <div class="ek-field"><label for="d-name">Name</label><input class="ek-input" id="d-name" aria-describedby="d-name-hint" placeholder="For example Aliasly"><p class="ek-hint" id="d-name-hint">The hint shows while the field has focus.</p></div>
  <div class="ek-field"><label for="d-sort">Sort</label><select class="ek-select" id="d-sort"><option>Newest first</option><option>By name</option></select></div>
  <div class="ek-field"><label for="d-note">Note</label><textarea class="ek-textarea" id="d-note"></textarea></div>
  <label class="ek-choice"><input type="checkbox" checked> Keep me posted</label>
  <details class="ek-more"><summary>More options</summary><div class="ek-field"><label for="d-tag">Tag</label><input class="ek-input" id="d-tag"></div></details>
---

**Use it** for every text box, list, tick box and optional section in a form.

**Do not use it** without a visible label: a placeholder disappears as soon as someone types.

**Keyboard and screen readers:** tie each label to its field with `for` and `id`. The hint is shown only while the field has focus, so link it with `aria-describedby` to have it read out too.

**Known gap:** the resting border is faint (well under 3 to 1 against the background), so a field can be hard to find for people with low vision. See the contrast table in [Foundations](/foundations/).
