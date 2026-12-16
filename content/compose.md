---
title: "Compose components"
description: "Buttons, fields, charts and more for apps on Android, iOS, desktop and the web, with a look of their own."
---

These are for apps, while the [web components](/web/) are for the eknath.dev sites. They are written once in Kotlin with Compose Multiplatform, which draws the same screens on every platform, and they don't use Material.

> [!NOTE]
> **Early.** They were made for [Dhanika CMP](https://projects.eknath.dev/projects/dhanika-cmp/) and only that app uses them so far. Names and settings still change, and there is no package to install yet.

## Try them

This opens the real components, running in your browser. It downloads about 5 MB, so it waits for you.

<figure class="ek-tool" id="gallery">
  <div class="ek-tool-head"><strong>Component gallery</strong><a class="ek-btn ek-btn-sm" href="https://dhanika.eknath.dev/#components" target="_blank" rel="noopener">Open in a new tab ↗</a></div>
  <p class="ek-btns"><button type="button" class="ek-btn ek-btn-primary" hidden>Load the gallery here</button></p>
  <figcaption>Press Light or Dark at the top of the gallery to see both.</figcaption>
</figure>
<script>
  (() => {
    const button = document.querySelector('#gallery button');
    button.hidden = false;
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = 'https://dhanika.eknath.dev/#components';
      frame.title = 'Component gallery';
      frame.style.height = '640px';
      button.parentElement.replaceWith(frame);
      frame.focus();
    });
  })();
</script>

## The ideas behind them

Four rules keep them feeling like one family:

- **Things answer where you touch them.** Ink spreads from your finger, not from the middle.
- **Buttons have weight.** They stand on an edge, sink when pressed and spring back.
- **Movement explains.** Digits roll up when a number grows, and a form returns to where it was opened from.
- **Less motion when asked.** Someone who turned animations down in their system settings gets the result without the movement.

## What there is

The names are the ones in the code:

| For | Components |
| --- | --- |
| Pressing | `PressButton` |
| Choosing | `InkChip`, `SlidePicker`, `InkSwitch`, `Wheel`, `Calendar` |
| Typing | `InkField`, `PickField`, `AmountPad` |
| Getting around | `Dock` for phones, `SideDock` for wider windows, `Steps` for first steps |
| Showing more | `Sheet`, `Fold`, `InkReveal` |
| Numbers and charts | `RollingNumber`, `Ring`, `Bars`, `PairBars`, `SplitBar` |
| Lists and cards | `CardStack`, `SwipeAway`, `ReorderColumn`, `PinnedHeader` |
| Empty places | `InkScene` |

`Steps`, `Fold`, `Wheel`, `SideDock`, `InkReveal`, `PairBars`, `ReorderColumn` and `PinnedHeader` are not in the gallery yet. You can see them at work in [the app](https://dhanika.eknath.dev/). The gallery also shows a few parts, such as `ListRow` and `Meter`, that still belong to Dhanika.

## Use them in your app

For now you copy the [`components` folder](https://github.com/Eganathan/Dhanika-CMP/tree/master/components) into your project. It never mentions Dhanika. Your colours, corners and type go in through one `KitTheme`.

The source is under the [Apache License 2.0](https://github.com/Eganathan/Dhanika-CMP/blob/master/LICENSE): use it and change it, also in an app you sell, and keep the licence and the copyright notice.

## What is next

A page for each component, with its settings and code to copy, once a second app uses them and the names have settled.
