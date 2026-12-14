---
title: "Code blocks"
description: "A bar that names the language or file, a Copy button, highlighted lines, and sideways scrolling."
weight: 17
file: ek-content.css
css: '\.ek-code'
markdown: |
  ```bash
  npm run theme:sync
  ```

  ```js {title="greet.js", hl_lines=[2]}
  export function greet(name) {
    return `Hello, ${name}`;
  }
  ```

  ```text
  Plain text has no name in its bar.
  ```
---

**Use it** for anything a reader will type or paste.

**How to write it:** three backticks and the language. Add `{title="greet.js"}` to show a file name, and `hl_lines=[2]` to mark lines.

**Keyboard and screen readers:** Copy is a real button and says when it has copied. Long lines scroll inside the block, not the page.
