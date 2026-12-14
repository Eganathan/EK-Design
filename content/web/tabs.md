---
title: "Tabs"
description: "Versions of the same thing, one at a time: macOS or Windows, npm or yarn. The choice is remembered."
weight: 19
file: ek-content.css
css: '\.ek-tab'
markdown: |
  {{< tabs >}}
  {{< tab "macOS" >}}
  ```bash
  brew install hugo
  ```
  {{< /tab >}}
  {{< tab "Windows" >}}
  ```powershell
  winget install Hugo.Hugo.Extended
  ```
  {{< /tab >}}
  {{< tab "Linux" >}}
  Use your distribution's package manager, or the release file from the Hugo site.
  {{< /tab >}}
  {{< /tabs >}}
---

**Use it** when a reader needs only one of the versions. **Do not use it** to hide things everyone should read.

**How to write it:** a `tabs` shortcode with one `tab` for each choice, as below. Markdown works inside a tab.

**Keyboard:** the arrow keys, Home and End move between tabs. Picking a name picks it in every set on the page that has it, and it is remembered for next time. Without scripts, and on paper, every version is shown under its name.
