---
title: "Screenshot"
description: "A picture of a program in a window frame, one for each theme."
weight: 22
file: ek-product.css
css: '\.ek-shot|\.ek-shot-bar|:root \.ek-only|:root\[data-theme=light\] \.ek-only'
example: |
  <div class="ek-product">
    <figure class="ek-shot">
      <div class="ek-shot-bar" aria-hidden="true"><i></i><i></i><i></i></div>
      <img class="ek-only-dark" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 300'%3E%3Crect width='800' height='300' fill='%230d1422'/%3E%3Ctext x='400' y='155' fill='%23a5b2c7' font-family='sans-serif' font-size='24' text-anchor='middle'%3EDark picture%3C/text%3E%3C/svg%3E" alt="The dark screen">
      <img class="ek-only-light" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 300'%3E%3Crect width='800' height='300' fill='%23eef2f8'/%3E%3Ctext x='400' y='155' fill='%23172033' font-family='sans-serif' font-size='24' text-anchor='middle'%3ELight picture%3C/text%3E%3C/svg%3E" alt="The light screen">
      <figcaption>What the picture shows, in one sentence.</figcaption>
    </figure>
  </div>
---

**Use it** for a real screen of the program, with made-up data.

**Both themes:** give two pictures, `ek-only-dark` and `ek-only-light`. Only the one for the reader's theme shows.

**Screen readers:** each picture needs `alt` text that says what is on the screen.
