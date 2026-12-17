---
title: "Icons"
description: "Logos of the languages, tools and services I write about, one set for every site."
layout: icons
---

## Use one on a site

Every site gets this set, so nothing needs to be copied. An icon takes the colour and the size of the text around it. It is decoration, so write the name beside it.

| Where | Write |
|---|---|
| An article | `{{</* icon kotlin */>}} Kotlin` |
| A Hugo layout | `{{ partial "ek-icon.html" "kotlin" }}` |
| The stack page on eknath.dev | `"icon": "kotlin"` in `data/uses.json` |

A row of logos that show their names is the [logo row](/web/logo-row/).

## Add one

1. Find it on [Simple Icons](https://simpleicons.org/).
2. Add one line to `site-theme/ek-icons.json`: its name, its group and its path.
3. Run `npm run theme:sync`. It then appears here and on every site.

## Where they come from

The shapes are from Simple Icons, which shares them under [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The logos still belong to their owners: use one to point at the thing it stands for, and do not redraw it.
