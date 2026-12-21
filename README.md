# EK Design

The shared look of the eknath.dev sites, and the source of [design.eknath.dev](https://design.eknath.dev/).

The site reads the files below where they are, so what it shows is what the sites use. Preview it with `hugo server --port 1320`.

| Folder | Holds |
| --- | --- |
| `site-theme/` | tokens, theme CSS and scripts, header, footer and other shared parts, the product page pieces (`ek-product.css`), icons and fonts |
| `brand/` | profile data used by the sites, and the share-card template |
| `hugo/` | the RSS, recent-content and robots templates |

The sites keep committed copies of these files, so each builds on its own. Edit here, then run `npm run theme:sync` in the workspace that holds the sites.

## Fonts

Manrope and DM Sans in `site-theme/fonts/` are by their own authors, under the [SIL Open Font License](https://openfontlicense.org/): [Manrope](https://github.com/sharanda/manrope), [DM Sans](https://github.com/googlefonts/dm-fonts).
