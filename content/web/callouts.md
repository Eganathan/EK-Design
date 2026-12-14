---
title: "Callouts"
description: "A boxed note that must not be missed: note, tip, important, warning, caution. Can start folded."
weight: 16
file: ek-content.css
css: '\.ek-callout'
markdown: |
  > [!NOTE]
  > Something worth knowing while you read.

  > [!TIP]
  > A better or quicker way to do it.

  > [!IMPORTANT]
  > A step that fails if you leave it out.

  > [!WARNING] Back up first
  > This changes your data.

  > [!CAUTION]
  > This deletes things and cannot be undone.

  > [!TIP]- Why does this work?
  > A folded callout keeps a long explanation out of the way until it is asked for.
---

**Use it** for the one thing a reader must not miss. **Do not use it** for ordinary text: a page full of boxes has none.

**How to write it:** a quote whose first line is `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]`. Words after it replace the title. Add `-` straight after the bracket to start folded, or `+` to start open and allow folding. GitHub shows the five plain kinds as callouts too.

**Screen readers:** the kind is written in the title, so colour is never the only signal.
