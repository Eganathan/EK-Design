---
title: "Live tool in an article"
description: "A working tool from Tools, framed inside a page."
weight: 7
file: ek-theme.css
css: '\.ek-tool'
example: |
  <figure class="ek-tool">
    <div class="ek-tool-head"><strong>How a change ships</strong><a class="ek-btn ek-btn-sm" href="https://tools.eknath.dev/tools/flow/#steps=Plan+-%3E+Build+-%3E+Ship">Open in Tools ↗</a></div>
    <iframe src="https://tools.eknath.dev/tools/flow/#steps=Plan+-%3E+Build+-%3E+Ship&amp;mode=present" title="How a change ships" loading="lazy" style="height:260px"></iframe>
    <figcaption>The frame grows to fit the tool.</figcaption>
  </figure>
---

In an article use the `tool` shortcode: `{{</* tool name="flow" steps="Plan -> Build -> Ship" /*/>}}`.
