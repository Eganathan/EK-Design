# Shared Hugo RSS

`rss.xml` is the canonical full-content RSS 2.0 template for the blog, QuickRef, and Projects. `npm run theme:sync` generates `layouts/_default/rss.xml` in each child; `theme:check` detects drift. The legacy override path deliberately supports the workflows pinned to Hugo 0.141.0 as well as local 0.154.5. Do not modify the PaperMod submodule.

Each site explicitly enables HTML/RSS for home and section pages. Existing JSON output and taxonomy/term feeds are retained. `services.rss.limit = -1` (YAML: `services: {rss: {limit: -1}}`) includes all published items; set a positive number to keep the newest N entries per feed. Limits apply after filtering and date ordering.

Feeds provide a summary in `description`, the complete rendered article in `content:encoded`, stable absolute permalink GUIDs, tags, publication dates, a self link, and a latest-modification build date. Nested sections are included recursively. Draft and future content follow Hugo's normal production rules; Search/Archives layouts are excluded. Optional `params.rssSections` restricts only the main feed: the blog uses `["posts"]`. This is separate from Hugo's automatically inferred `mainSections`, so multi-collection sites retain all their references.

CDATA terminators and summary XML text are escaped safely. Root-relative HTML href/src attributes and fragment-only links are made absolute for readers. Other authored URLs, including protocol-relative external URLs, are preserved. JavaScript-only embeds may still require visiting the article, depending on reader support.

Feed discovery is included on list and article pages. QuickRef/Projects expose an RSS footer link; the blog exposes an RSS menu entry and retains PaperMod's existing feed buttons.

```sh
npm run theme:sync
npm run theme:check
npm run test:rss
# Or validate the exact CI binary:
HUGO_BINARY=/path/to/hugo-0.141.0 python3 tests/rss.test.py
```

The isolated tests cover full text beyond summary breaks, scope, nested sections, draft/future/utility exclusion, sorting/limits, XML edge cases, and absolute reader links. Build production sites into temporary destinations and parse every generated RSS XML before publication. Commit and push child changes first, verify their Pages runs and public feeds, then record the child revisions in Command Center.

Official reference: https://gohugo.io/templates/rss/
