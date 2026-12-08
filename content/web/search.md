---
title: "Search and filter"
description: "One search in every header for all the sites, and a filter box for the list on the page."
weight: 4
file: ek-search.js
css: '\.search-box'
example: |
  <label class="search-box">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-6 7v6l-4 2v-8Z"/></svg>
    <input type="search" aria-label="Filter tools" placeholder="Filter these tools…" autocomplete="off">
  </label>
---

There are two, and they never look or behave the same way.

| | Site search | Filter box |
|---|---|---|
| Where | The header of every page | Above one list |
| Finds | Pages on all the sites | Items in that list |
| Looks like | A magnifier, "Search" | A funnel, "Filter…" |
| Keys | `/` or ⌘K / Ctrl+K | None |

**Site search comes with the header.** Do not add another search to a page. Each site publishes `/search.json` (built from `hugo/home.search.json`), and `site-theme/ek-search.js` reads them all. It searches each page's title, description, tags and headings, not its full text; if a page should be found by another word, add a tag. Matching is Fuse.js, the engine PaperMod uses.

**Use a filter box** above a list long enough to hunt through. **Do not use it** for a short list that fits on one screen. The box on [all web components](/web/) is a working one.

**Keyboard and screen readers:** in site search, each result is labelled with the site it is from; arrows move through results, Enter opens one, Esc closes, and the number found is announced. A filter box needs an `aria-label` that says what is filtered, and a status region saying how many items are left.

## Related links

Under an article, up to four pages from the other sites that share its subject, labelled the same way as search results. They come with the header script; no page adds them by hand. To connect two pages, give them a common tag.
