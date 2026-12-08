---
title: "Live tool in an article"
description: "A working tool from Tools, framed inside a page."
weight: 12
file: ek-theme.css
css: '\.ek-tool'
example: |
  <figure class="ek-tool">
    <div class="ek-tool-head"><strong>How a change ships</strong><a class="ek-btn ek-btn-sm" href="https://tools.eknath.dev/tools/flow/#steps=Plan+-%3E+Build+-%3E+Ship">Open in Tools ↗</a></div>
    <iframe src="https://tools.eknath.dev/tools/flow/#steps=Plan+-%3E+Build+-%3E+Ship&amp;mode=present" title="How a change ships" loading="lazy" style="height:260px"></iframe>
    <figcaption>The frame grows to fit the tool.</figcaption>
  </figure>
---

**Use it** in an article when a working chart or diagram says more than a paragraph.

**Do not use it** for decoration, or many times on one page: each frame loads a whole tool.

**How to build it:** in an article use the shortcode: `{{</* tool name="flow" steps="Plan -> Build -> Ship" /*/>}}`.

**Keyboard and screen readers:** the frame needs a `title`. Say the main point in a sentence before it or in the caption, so someone who cannot see it still gets it.
