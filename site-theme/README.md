# Shared Eknath site identity

site-theme/ owns the palette, typography, layout primitives, header/footer, and small browser utilities. brand/profile.json owns personal role/bio/metadata. hugo/ owns RSS, recent-content and robots output templates.

Run npm run theme:sync to update consumers and npm run theme:check to inspect drift. Sync only writes changed files. Each child commits generated copies so independent deployments do not require a parent checkout or a central asset host.

## Ownership

- Landing consumes shared tokens, profile data, theme preferences and the generated header/CSS, retaining its own portrait-led page composition and Google Form contact dialog.
- The blog consumes shared tokens, styles, utilities, and generated header/footer through a local PaperMod adapter. The vendor submodule is unchanged.
- QuickRef, Projects and Tools share the Hugo document shell, header/footer, styles, and utilities. Individual browsing/detail templates stay local.
- Buttons, form fields and menus are one shared kit in `ek-components.css` (the sync puts it inside `ek-theme.css`; the landing page loads it on its own): `.ek-btn` (variants `-primary`, `-quiet`, `-sm`, `-lg`, `-icon`), `.ek-menu` (a button that opens a short list), and `.ek-field`, `.ek-input`, `.ek-select`, `.ek-textarea`, `.ek-hint`, `.ek-choice`, `.ek-more`. Use them instead of a site-specific button. Status colours (`--ek-ok`, `--ek-warn`, `--ek-danger`) are tokens measured at 4.5:1 or more in both themes; do not hard-code status colours.
- `ek-library.css` is the collection layout (side rail, toolbar, grouped cards) that QuickRef and Tools share, loaded before their own `site.css`.
- `asset-url.html` adds a content hash to asset addresses; sync writes it for Blog, QuickRef, Projects and Tools with each site's static folder.
- Palette variables use the --ek- namespace to avoid conflicting with PaperMod's variable semantics.
- Manrope and DM Sans use Google Fonts with system fallbacks. Landing bundles its original portrait and social-icon assets locally.

## Recent content

The Hugo sites emit a small recent.json with six published items. Landing progressively refreshes its writing/project/reference lists from those endpoints. A committed data/recent.json snapshot is rendered into HTML at build time for use without JavaScript or when a feed cannot be reached.

Run npm run content:sync to refresh the snapshot from published sites. For local build outputs under blog/, quickref/, and projects/, run node scripts/sync-recent-content.mjs --from-build /absolute/build/directory.

Writing is a quiet horizontal strip. Projects and QuickRef are compact expandable additions.

## Feedback for actions (copy, save)

`ek-feedback.js` is one small file that every site loads. It carries its own styles, so a page needs nothing else. Every action that copies or saves uses it, so the feedback is the same everywhere: a short message at the bottom of the screen (read aloud by screen readers), and the pressed button briefly says "Copied" and turns green.

- From a script: `ekCopy(text, { button, done: 'Link copied' })`, `ekToast('Image saved.')`, `ekToast('Could not save.', 'error')`.
- With no script: `<button class="ek-btn" data-ek-copy="text" data-ek-done="Link copied">Copy link</button>`. `data-ek-copy="#id"` copies that element's text.
- Words: past tense, say what was done ("Link copied", "Image saved"). A failure says what to do next, and never looks like success.
- Do not write a copy or save handler of your own. If something needs a different look, change this file.

## A live tool in an article

The `tool` shortcode puts a tool from tools.eknath.dev on a page of the blog, QuickRef or Projects. Use it instead of an ASCII-art diagram, a hand-drawn picture or a screenshot of a chart. It is generated into each site by `npm run theme:sync` (the list of tools comes from the tools' own data, so a new tool is available as soon as it exists).

```
{{< tool name="flow" steps="Plan -> Build -> Test -> Ship" loop="3>2" title="How a change ships"  />}}

{{< tool name="diagram" title="How a request flows" caption="One sentence under it." >}}
Browser -> API: HTTPS
API -> DB: SQL
{{< /tool >}}
```

- Without a body, close it with ` />` (`{{< tool name="flow" steps="…" />}}`); Hugo requires that. `name` is required. `title`, `height` (a starting height) and `caption` are for the embed. Every other argument is an input of the tool; the body is the tool's main input. A mistake in the name stops the build with a message.
- The frame fits its tool: the tool tells the page how tall it is. Inside a frame a diagram shrinks to fit the width, and "Open in Tools" shows it full size.
- QuickRef pages can also set `tool_embed` in the front matter; it uses the same component, placed after the first section.
- While you preview with `hugo serve`, the frame uses the local Tools site (port 1319).
- Put a short sentence before it that says what it shows, and keep the main facts in the text too.

## Verification and release

Use production builds, JavaScript syntax checks, shared-source checks, and browser/visual verification. Do not add tests for this work, per the owner's instruction.

When publication is authorized, commit/push children first, verify deployments, then record revisions and shared source in Command Center. A parent push alone does not publish the children. Theme preferences are shared across HTTPS eknath.dev subdomains, with per-origin fallback elsewhere.

## Theme preference

Dark is the default in each document. ek-theme-preference.js loads before CSS and provides EKTheme.read/save/sync. Explicit choices are preserved: shared HTTPS eknath.dev cookie first, then localStorage, legacy PaperMod preference, then dark. The one-year Secure/SameSite=Lax cookie contains only light or dark and spans the main domain and subdomains; it is written only on explicit selection. Open pages resync on focus, visibility and pageshow. Non-eknath.dev hosts remain origin-local. Theme adapters listen for ek-theme-change. Generated copies belong in each independently deployed repository.

## Unified site header

The canonical component lives in Command Center site-theme/header.html and ek-header.css. Theme sync generates it for Landing src/partials/header.html and the Hugo header partials, plus the same stylesheet in each public CSS folder. Do not hand-edit generated copies. Landing's build injects that partial, preserving its own page composition. Navigation is Home, Blog, Projects, QuickRef everywhere; only aria-current changes. Shared fixed grid sizing, always-reserved theme control and standardized root scrollbar prevent header movement between sites. Blog's local tools remain a separate secondary menu.

## Area switch

For a site with peer areas that must not be mixed (QuickRef: References are looked up, Skills are run). The component is presentation only: site-theme/ek-area-switch.html plus the .ek-areas rules in ek-theme.css. A site passes its own labels, captions, links, counts and the current area: `{{ partial "ek-area-switch.html" (dict "label" "..." "items" (slice (dict "title" "..." "caption" "..." "href" "..." "count" N "current" true) ...)) }}`. Theme sync copies the partial to QuickRef and Projects, and the CSS everywhere ek-theme.css goes. QuickRef's call lives in its local partials/scope-switch.html. A pill control: bold titles with a count, a filled active pill (button fill and text tokens, so contrast holds in both themes), a visible focus ring, and two equal halves on narrow screens. Captions are optional and left out in QuickRef. An item may carry a `key`, rendered as `data-area`, so a site can swap panels in place instead of navigating (QuickRef does: one landing page, two panels). An optional `back` (`dict "href" "..." "label" "..."`) adds an iPhone-style round back button at the start of the same row, so no separate "back" text link is needed; QuickRef shows it on every page except the home page and the Skills landing.

## Secondary menu

The slim row of text links under the main header, taken from the Blog's menu (muted 12px links, 24px gaps, one divider line, accent on hover and for the current page). Component: site-theme/ek-subnav.html plus `.ek-subnav` in ek-theme.css; a site passes `label` and `items` (title, href, current, external). Theme sync copies the partial to QuickRef and Projects. QuickRef uses it for Tags, Contribute, Source and RSS. The Blog keeps its own `.blog-menu` markup and styles unchanged.

## Components

Article pieces are written in Markdown and built by render hooks and two shortcodes that the sync copies to Blog, QuickRef, Projects and Tools; their styles are `ek-content.css`, which the sync puts inside `ek-theme.css`. Edit them here, never in a site.

| Piece | Write | Source |
| --- | --- | --- |
| Callout | `> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`; words after it are the title; `-` starts folded | `ek-render-blockquote.html` |
| Code block | a fenced block with its language; `{title="file.js"}` names it | `ek-render-codeblock.html` |
| Table | an ordinary Markdown table | `ek-render-table.html` |
| Tabs | the `tabs` shortcode holding `tab "Name"` shortcodes | `ek-tabs.html`, `ek-tab.html` |

Each has a page with a live example under [design.eknath.dev/web](https://design.eknath.dev/web/).

The article sites are static: articles and reference only. Interactive pieces (forms, charts, checklists, a guided journey, reports) live on the tools site, tools.eknath.dev (`sites/tools`, its own repo), which uses this shared theme.

## Site search

The header carries one search for all the sites (`ek-search.js`, opened with `/` or Ctrl/Cmd+K). Every Hugo site publishes `/search.json` from `hugo/home.search.json`: title, description, tags and headings only, so the download stays small. `ek-fuse.js` is Fuse.js (Apache 2.0), copied from PaperMod; copy it again after a PaperMod update. The same script adds "Related on the other sites" under an article, from the same lists; nothing shows unless the match is solid, and giving two pages a common tag connects them. Boxes above a list are filters, not search: funnel icon, "Filter…".
