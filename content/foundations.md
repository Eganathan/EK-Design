---
title: "Foundations"
description: "The values everything is built from, read straight from the theme."
layout: foundations
---

## Spacing

There are no spacing names yet. The shared components mostly use gaps of 8, 10 and 12 px, and 18 to 20 px around a block. Reuse those before adding another value.

## Motion

Movement is short and quiet. Hover and press take about 0.15 seconds; the header and the theme change take up to 0.4 seconds. Anything bigger must be switched off under `prefers-reduced-motion`.

## Icons

Icons are inline SVG on a 24 by 24 grid, drawn with a 2 px rounded line in `currentColor`, so they follow the text colour. Inside an icon button they are 18 px. An icon that is the only content of a control needs a label.

## Phones

One column, nothing scrolls sideways except tables and code, and things you tap grow: buttons keep their size, menu items and links in the sub menu get taller. The breakpoint most shared pieces use is 600 px. Every component page shows its phone view.

## Words

Use plain words and short sentences, and introduce a term before using it. A title says what the page is; a button says what it does ("Download", not "Click here"). Keep one word per idea across the sites: Cheatsheet, Skill, Trove, Check, Preview, Download, Embed.

## Accessibility minimum

Every site keeps these: visible focus on everything you can click, text contrast of at least 4.5 to 1 in both themes, nothing shown by colour alone, touch targets of at least 24 px, motion that respects the reduced-motion setting, and a name on every control.
