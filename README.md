# EK Design

The shared look of the eknath.dev sites, and the future source of design.eknath.dev.

| Folder | Holds |
| --- | --- |
| `site-theme/` | tokens, theme CSS and scripts, header, footer and other shared parts, icons and fonts |
| `brand/` | profile data used by the sites, and the share-card template |
| `hugo/` | the RSS, recent-content and robots templates |

The sites keep committed copies of these files, so each builds on its own. Edit here, then run `npm run theme:sync` in the workspace that holds the sites.

## Fonts

Manrope and DM Sans in `site-theme/fonts/` are by their own authors, under the [SIL Open Font License](https://openfontlicense.org/): [Manrope](https://github.com/sharanda/manrope), [DM Sans](https://github.com/googlefonts/dm-fonts).
