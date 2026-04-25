# Kate Snow — Portfolio Website: Refined Plan

**Project name:** katesnow.work  
**Purpose:** Fine art portfolio for a printmaker and painter. Showcase work, connect with collectors and galleries, and be easy to maintain without a CMS.

---

## Guiding Principles

- **No CMS.** Content is managed entirely through folders, images, and JSON files. Adding a new piece = drop an image in a folder + add one JSON entry.
- **Config-defined navigation.** `site-config.json` defines the nav tree — labels, order, and which folder each entry points to. The JS reads the gallery data from those folders. Adding a gallery = create the folder + add one line to the nav array.
- **Art first.** Minimal chrome — thin header, lots of white space, no clutter. Style pulled primarily from annmarienafziger.com.
- **Static and portable.** Pure HTML/CSS/JavaScript, deployable to GitHub Pages, Netlify, or any web host with no server-side code required.

---

## Site Map

```
katesnow.work/
├── Home                          ← single featured image; click → defined gallery
├── Portfolio (dropdown)
│   ├── Paintings                 ← flat gallery
│   ├── Prints                    ← flat gallery (printmaking)
│   ├── EarthWorks               ← sub-dropdown
│   │   ├── Topsail
│   │   ├── Socorro
│   │   └── Prescott
│   └── Projects                  ← flat gallery (same pattern as all others)
├── About (dropdown)
│   ├── Bio
│   ├── CV
│   └── Artist Statement
├── Contact                       ← inline form or modal
└── Instagram                     ← external icon link (opens new tab)
```

---

## Folder & Content Structure

```
katesnow.work/
├── index.html
├── gallery.html           ← reusable gallery grid page (driven by JSON)
├── work.html              ← reusable individual work detail page
├── about.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── site-config.json       ← global config: home image, featured gallery link, nav order
│
└── content/
    ├── portfolio/
    │   ├── paintings/
    │   │   ├── gallery.json
    │   │   └── images/
    │   │       ├── untitled-2024.jpg
    │   │       └── ...
    │   ├── prints/
    │   │   ├── gallery.json
    │   │   └── images/
    │   ├── earthworks/
    │   │   ├── topsail/
    │   │   │   ├── gallery.json
    │   │   │   └── images/
    │   │   ├── socorro/
    │   │   │   ├── gallery.json
    │   │   │   └── images/
    │   │   └── prescott/
    │   │       ├── gallery.json
    │   │       └── images/
    │   └── projects/
    │       ├── gallery.json
    │       └── images/
    └── about/
        ├── bio.md
        ├── statement.md
        └── cv.pdf
```

### `site-config.json` — global settings and nav tree

The nav array is the authoritative list of portfolio entries. The JS reads each entry's `path` to load its `gallery.json` and images. Adding a new gallery means creating the folder and adding one object to the array — nothing else to change.

```json
{
  "siteTitle": "Kate Snow",
  "homeImage": "content/portfolio/paintings/images/18-Final.jpg",
  "homeImageAlt": "Untitled, 2025, oil on canvas",
  "homeLinkTo": "content/portfolio/paintings",
  "instagramUrl": "https://www.instagram.com/yourhandle",
  "contactEmail": "kate.snow98@gmail.com",

  "magnifier": {
    "lensSize": 150,
    "zoomRatio": 3
  },

  "nav": [
    { "label": "Paintings", "path": "content/portfolio/paintings" },
    { "label": "Prints",    "path": "content/portfolio/prints" },
    {
      "label": "EarthWorks",
      "children": [
        { "label": "Topsail",  "path": "content/portfolio/earthworks/topsail" },
        { "label": "Socorro",  "path": "content/portfolio/earthworks/socorro" },
        { "label": "Prescott", "path": "content/portfolio/earthworks/prescott" }
      ]
    },
    { "label": "Projects", "path": "content/portfolio/projects" }
  ]
}
```

- `lensSize` — diameter of the loupe circle in pixels (configurable, default 150)
- `zoomRatio` — how many times to magnify; `3` means 3× (configurable, default 3)

### `gallery.json` — one per gallery folder

```json
{
  "title": "Topsail",
  "description": "Optional intro paragraph shown above the grid.",
  "works": [
    {
      "id": "topsail-001",
      "filename": "topsail-salt-marsh.jpg",
      "title": "Salt Marsh",
      "medium": "Oil on canvas",
      "size": "24 × 30 in",
      "date": "2024",
      "price": "price available upon request",
      "narrative": "This piece began as a series of drawings made on site at low tide..."
    },
    {
      "id": "topsail-002",
      "filename": "topsail-dune-line.jpg",
      "title": "Dune Line",
      "medium": "Woodblock print",
      "size": "12 × 18 in",
      "date": "2023",
      "price": "450",
      "narrative": "..."
    }
  ]
}
```

**Price field rules:**
- A number string (e.g. `"450"`) → displays as `$450`
- `"price available upon request"` → displays that phrase literally
- `"sold"` → displays `Sold`
- Omitted or `""` → field is hidden entirely

---

## Header / Navigation

Modeled on **annmarienafziger.com** styling (small, faint, spaced caps) with **dropdown menus** from jeffhein.com's portfolio pattern.

```
[Kate Snow]           Paintings   EarthWorks ▾   Prints       About ▾   Contact   [Instagram icon]
 ← left-aligned                                                           right-aligned →
```

- **Left:** "Kate Snow" as a subtle logotype — clicking it goes to the home page (featured image).
- **Center:** Portfolio categories as flat links or dropdowns, dynamically built from `site-config.json` and the `content/portfolio/` folder structure.
- **Right:** About (dropdown: Bio, CV, Artist Statement), Contact, Instagram icon.
- **Style:** Thin font, letter-spacing, very light weight. No bold. Faint color on default state, darker on hover. No background or border — header floats above the page.
- **Dropdown behavior:** Appears on hover (desktop) or tap (mobile); no mega-menus, just a simple vertical list of links.

---

## Pages

### Home

- Full-viewport (or large) single image — the "featured work."
- Image and the gallery it links to are defined in `site-config.json`.
- Minimal overlay or no text on the image itself — the title and "view paintings →" (or equivalent) can appear below or on hover.
- On click, navigates to the gallery defined in config.

### Gallery Grid (`gallery.html`)

- URL pattern: `/gallery/?g=paintings` or `/paintings/` depending on routing choice (see Tech Notes).
- Masonry-style or uniform grid — **confirm:** uniform grid (consistent crop) vs. masonry (natural proportions). Ann Marie uses masonry-ish natural proportions. Recommend natural proportions to honor the artwork's aspect ratio.
- Thumbnails are cropped consistently on hover with a subtle zoom-in effect.
- **Hover state:** `cursor: zoom-in` over thumbnails. The loupe lens is active on the Individual Work page only (not on thumbnails, where the image is too small to be useful).
- Clicking a thumbnail opens the Individual Work view.
- Optional: brief gallery intro text above the grid (from `gallery.json` → `description` field).

### Individual Work (`work.html`)

Layout: two-column on desktop, stacked on mobile.

```
┌─────────────────────────────┬──────────────────────────┐
│                             │  Title                   │
│      Work Image             │  Medium                  │
│   (click to zoom/lightbox)  │  Size                    │
│                             │  Date                    │
│                             │  Price / Upon Request    │
│                             │                          │
│                             │  ─────────────────────── │
│                             │                          │
│                             │  [Narrative text]        │
│                             │  Multi-paragraph story   │
│                             │  about this piece.       │
│                             │                          │
└─────────────────────────────┴──────────────────────────┘
    ←  Previous Work                        Next Work →
```

- **Left/right navigation arrows** at the bottom (or sides) step through works within the same gallery.
- **Loupe / magnifier lens:** when the cursor moves over the artwork image, a circular lens appears — like a jeweler's loupe — showing that region of the image zoomed in. The lens follows the mouse. This is a CSS/JS effect using a scaled `background-image` on a positioned `div`: the background is the same image, sized to `originalWidth × zoomRatio` by `originalHeight × zoomRatio`, and offset so the magnified region tracks the cursor. If the image is already rendered at its full pixel resolution, the loupe still zooms in — showing individual pixels, brushstrokes, or print texture. Both `lensSize` (lens circle diameter, px) and `zoomRatio` are set in `site-config.json`. Default: 150px lens, 3× zoom.
- **Cursor:** `cursor: crosshair` or `cursor: none` over the image while the loupe is active (the lens itself is the visual feedback).
- Metadata fields rendered from `gallery.json` work entry: Title, Medium, Size, Date, Price.
- Narrative rendered as plain paragraphs (supports line breaks from the JSON string).

### About — Bio (`about.html`)

- Simple single-column text page.
- Content from `content/about/bio.md` (Markdown rendered to HTML via a small JS library like `marked.js`, or pre-rendered at build time).

### About — CV

- Renders `content/about/cv.pdf` inline (PDF embed) with a download link.
- Alternative: CV as a styled HTML page from a `cv.json` data file (easier to edit, more consistent styling).

### About — Artist Statement

- Single-column text page, same pattern as Bio.
- Content from `content/about/statement.md`.

### Contact

- Can be a standalone page or a slide-down panel triggered from the header.
- Fields: Name, Email, Message.
- Sends to `kate.snow98@gmail.com`.
- Since the site is static (no server), use a free form service: **Formspree** (https://formspree.io) or **Netlify Forms** — paste one attribute into the form tag, zero backend required.

---

## Style Guide (Starting Point — To Be Tweaked)

| Element | Value |
|---|---|
| Primary font | Serif or thin sans-serif (e.g. Cormorant Garamond, EB Garamond, or similar) |
| Nav font | Small caps or letter-spaced light weight, ~12–13px |
| Background | Off-white (`#fafaf8`) or pure white |
| Text | Near-black (`#1a1a1a`) |
| Nav/links | Light gray default, near-black on hover, no underline |
| Grid gap | 16–24px |
| Header height | ~60px, no heavy border — just a very thin bottom rule or none |
| Transitions | 200ms ease on hovers |

> Pull colors and font choices from annmarienafziger.com during build — her aesthetic is the target. The Jeff Hein dropdown pattern is adopted for structure only; his font/color choices are not carried over.

---

## Tech Stack Recommendation

### Option A — Vanilla JS + JSON (Recommended for simplicity)

No build tools, no Node.js, no install step. Just files.

- HTML pages use JavaScript `fetch()` to load `gallery.json` and `site-config.json` at runtime and render the UI.
- To add a new work: drop an image in the folder, add a JSON entry.
- To add a new gallery: create a subfolder with `gallery.json` + `images/`, then add the gallery to the nav in `site-config.json`.
- **Deploy:** drag-and-drop to Netlify, or push to GitHub → GitHub Pages auto-serves.
- **Local editing:** requires running a simple local server (`python -m http.server` or VS Code Live Server) because browsers block `fetch()` on local `file://` URLs.

### Option B — Eleventy (11ty) Static Site Generator

Slightly more setup, but generates pure static HTML — no JavaScript required to render pages.

- Content is Markdown + JSON; templates are HTML with simple template syntax.
- Folder structure maps directly to URLs.
- Build command: `npx @11ty/eleventy` → outputs a `_site/` folder of plain HTML files.
- Good if you want the site to work without JavaScript enabled.

**Recommendation:** Start with Option A (vanilla JS). It has zero dependencies and Kate can edit content in any text editor. If the project grows or SEO becomes important, migrate to Option B.

---

## Deployment Recommendation

**Netlify** (free tier):
- Connect a GitHub repo → every push to `main` auto-deploys.
- Built-in form handling (for the contact form) — no Formspree account needed.
- Custom domain support (point `katesnow.work` DNS to Netlify).

---

## Open Questions / Decisions Needed

1. **Prints vs. Paintings split** — The original plan grouped printmaking and painting together. Should `Prints` be its own top-level nav item (current plan), or nested under a broader "Works" dropdown?
2. **EarthWorks parent link** — Should clicking "EarthWorks" in the nav link to anything, or just open the sub-dropdown?
3. **Gallery grid style** — Natural aspect ratios (masonry-like, Ann Marie's approach) vs. uniform square crops?
4. **CV format** — PDF embed + download link, or a styled HTML page from structured data (easier to maintain, more consistent look)?
5. **Mobile nav** — Hamburger menu on mobile, or a simpler stacked header?
6. **Featured home image** — Single defined piece (current plan), or a curated rotating list?
7. **Instagram handle** — Needed to complete `site-config.json`.

---

## What's Already Decided

- Domain: `katesnow.work`
- Contact email: `kate.snow98@gmail.com`
- Categories: Paintings, Prints, EarthWorks (sub-galleries: Topsail/Socorro/Prescott), Projects — all are flat image+JSON galleries
- Header model: Ann Marie Nafziger (style) + Jeff Hein (dropdown structure)
- Right-column metadata on detail view: Title, Medium, Size, Date, Price (or "price available upon request")
- Left column on detail view: full artwork image with zoom
- Below image: narrative text about the piece
- Instagram icon in header
- No CMS — JSON + folder driven; `site-config.json` nav array points to content folders, JS reads them
- Loupe magnifier on Individual Work page: circular lens, configurable size and zoom ratio, pixel-level zoom if image is already at full resolution
