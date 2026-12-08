---
title: "Fields"
description: "Text inputs, lists, tick boxes and a fold for rare options."
weight: 3
file: ek-components.css
css: '\.ek-field|\.ek-input|\.ek-select|\.ek-textarea|\.ek-hint|\.ek-choice|\.ek-more'
example: |
  <div class="ek-field"><label for="d-name">Name</label><input class="ek-input" id="d-name" placeholder="For example Aliasly"><p class="ek-hint">The hint shows while the field has focus.</p></div>
  <div class="ek-field"><label for="d-sort">Sort</label><select class="ek-select" id="d-sort"><option>Newest first</option><option>By name</option></select></div>
  <div class="ek-field"><label for="d-note">Note</label><textarea class="ek-textarea" id="d-note"></textarea></div>
  <label class="ek-choice"><input type="checkbox" checked> Keep me posted</label>
  <details class="ek-more"><summary>More options</summary><div class="ek-field"><label for="d-tag">Tag</label><input class="ek-input" id="d-tag"></div></details>
---

