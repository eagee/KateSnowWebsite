# Kate Snow Portfolio — Full Implementation Spec

**For:** Qwen3.6-35b-a3b  
**Goal:** Build a complete static portfolio website. Every decision is made below. Implement exactly as specified. Do not ask clarifying questions — defaults are provided for everything.

---

## 1. Tech Stack & Constraints

- **Vanilla HTML + CSS + JavaScript only.** No frameworks, no bundlers, no Node.js, no npm.
- **No server-side code.** The site is a folder of static files served from Netlify.
- **Content is JSON + images.** All portfolio content lives in `content/` subfolders as `gallery.json` files and image files.
- **One external JS dependency only:** `marked.js` (loaded from CDN) for rendering Markdown on About pages.
- **All other functionality:** hand-written vanilla JS.
- The site must work when served from a web server (Netlify, or local `python -m http.server`). It does NOT need to work when opened directly as `file://` URLs.

---

## 2. Complete File & Folder Structure

Create exactly this structure. Every file listed here must be created.

```
/ (site root)
├── index.html
├── gallery.html
├── work.html
├── about.html
├── contact.html
├── site-config.json
│
├── css/
│   └── style.css
│
├── js/
│   ├── nav.js          ← shared header/nav, included on every page
│   ├── gallery.js      ← gallery grid logic, included only on gallery.html
│   ├── work.js         ← individual work detail logic, included only on work.html
│   ├── about.js        ← about section logic, included only on about.html
│   └── loupe.js        ← magnifier lens, included only on work.html
│
└── content/
    ├── portfolio/
    │   ├── paintings/
    │   │   ├── gallery.json
    │   │   └── images/          ← .jpg/.png artwork images go here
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
        └── cv.pdf              ← placeholder; user will replace
```

---

## 3. Data Files

### 3.1 `site-config.json`

Create this file at the site root with exactly this structure:

```json
{
  "siteTitle": "Kate Snow",
  "homeImage": "content/portfolio/paintings/images/18-Final.jpg",
  "homeImageAlt": "Featured work",
  "homeLinkTo": "content/portfolio/paintings",
  "instagramUrl": "https://www.instagram.com/placeholder",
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

### 3.2 `gallery.json` (one per gallery folder)

Each portfolio subfolder contains a `gallery.json` with this exact shape:

```json
{
  "title": "Paintings",
  "description": "Optional one-paragraph intro shown above the grid. Can be empty string.",
  "works": [
    {
      "id": "paintings-001",
      "filename": "salt-marsh.jpg",
      "title": "Salt Marsh",
      "medium": "Oil on canvas",
      "size": "24 × 30 in",
      "date": "2024",
      "price": "price available upon request",
      "narrative": "Multi-paragraph narrative about this piece. Use \\n\\n to separate paragraphs."
    },
    {
      "id": "paintings-002",
      "filename": "dune-line.jpg",
      "title": "Dune Line",
      "medium": "Oil on canvas",
      "size": "18 × 24 in",
      "date": "2023",
      "price": "850",
      "narrative": "Another narrative here."
    }
  ]
}
```

**Price field rendering rules — implement exactly:**
- String is a number like `"850"` → render as `$850`
- String is `"price available upon request"` (case-insensitive) → render that phrase as-is
- String is `"sold"` (case-insensitive) → render `Sold`
- Field is missing, `null`, or `""` → hide the price row entirely

### 3.3 Placeholder content files

Create `content/about/bio.md`:
```markdown
# Bio

Kate Snow is a printmaker and painter based in the American Southwest.
```

Create `content/about/statement.md`:
```markdown
# Artist Statement

Placeholder artist statement.
```

Create placeholder `gallery.json` files in every gallery folder listed in section 2 with the structure from 3.2. Each must have an empty `works` array, an empty `description`, and these exact titles (matching the nav labels in `site-config.json`):

| Folder | `title` value |
|---|---|
| `content/portfolio/paintings/gallery.json` | `"Paintings"` |
| `content/portfolio/prints/gallery.json` | `"Prints"` |
| `content/portfolio/earthworks/topsail/gallery.json` | `"Topsail"` |
| `content/portfolio/earthworks/socorro/gallery.json` | `"Socorro"` |
| `content/portfolio/earthworks/prescott/gallery.json` | `"Prescott"` |
| `content/portfolio/projects/gallery.json` | `"Projects"` |

### 3.4 CV file

Do NOT create `content/about/cv.pdf` — the user will upload it later. The CV page (`about.html?section=cv`) will show a broken iframe until the file exists; this is expected and does not need to be handled in code.

---

## 4. URL Routing

All navigation between pages uses standard HTML query parameters. No hash routing, no SPA routing.

| Page | URL Pattern | Example |
|---|---|---|
| Home | `index.html` | `index.html` |
| Gallery grid | `gallery.html?path=<encoded path>` | `gallery.html?path=content%2Fportfolio%2Fpaintings` |
| Individual work | `work.html?path=<encoded path>&id=<work id>` | `work.html?path=content%2Fportfolio%2Fpaintings&id=paintings-001` |
| About section | `about.html?section=bio` | `about.html?section=bio` |
| About CV | `about.html?section=cv` | `about.html?section=cv` |
| About Statement | `about.html?section=statement` | `about.html?section=statement` |
| Contact | `contact.html` | `contact.html` |

Use `encodeURIComponent(path)` when building links and `decodeURIComponent(new URLSearchParams(location.search).get('path'))` when reading them.

---

## 5. Shared Header / Navigation (`js/nav.js`)

This script is included on every page. It builds the `<header>` from `site-config.json` and inserts it into the page.

### 5.1 Header HTML structure (produced by nav.js)

```html
<header class="site-header">
  <a class="site-title" href="index.html">Kate Snow</a>
  <nav class="site-nav">
    <!-- portfolio items rendered here from config.nav -->
  </nav>
  <div class="header-right">
    <div class="nav-dropdown">
      <span class="nav-label">About</span>
      <div class="dropdown-menu">
        <a href="about.html?section=bio">Bio</a>
        <a href="about.html?section=statement">Artist Statement</a>
        <a href="about.html?section=cv">CV</a>
      </div>
    </div>
    <a href="contact.html" class="nav-link">Contact</a>
    <a href="{instagramUrl}" target="_blank" rel="noopener" class="nav-instagram" aria-label="Instagram">
      <!-- SVG Instagram icon inline, see section 5.3 -->
    </a>
  </div>
</header>
```

### 5.2 Portfolio nav rendering algorithm

For each item in `config.nav`:

- If the item has no `children`: render `<a href="gallery.html?path={encoded path}" class="nav-link">{label}</a>`
- If the item has `children`: render a dropdown:

```html
<div class="nav-dropdown">
  <span class="nav-label">{label}</span>
  <div class="dropdown-menu">
    <!-- for each child, render an <a> to gallery.html?path=... -->
  </div>
</div>
```

EarthWorks has children so it becomes a dropdown. The EarthWorks label itself is not a link — clicking it opens the dropdown only.

### 5.3 Instagram icon

Use this inline SVG (standard Instagram glyph, no external icon library):

```html
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
  <circle cx="12" cy="12" r="4"/>
  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
</svg>
```

### 5.4 `nav.js` implementation

```javascript
// nav.js — included on every page via <script src="js/nav.js"></script>

// Set the promise synchronously so any page script can `await window.__configPromise`
// without polling. nav.js is always loaded first, so this is always set before other
// scripts run.
window.__configPromise = fetch('site-config.json').then(r => r.json());

async function initNav() {
  const config = await window.__configPromise;
  window.__siteConfig = config;

  const header = document.createElement('header');
  header.className = 'site-header';

  // Left: site title
  const title = document.createElement('a');
  title.href = 'index.html';
  title.className = 'site-title';
  title.textContent = config.siteTitle;
  header.appendChild(title);

  // Center: portfolio nav
  const nav = document.createElement('nav');
  nav.className = 'site-nav';

  config.nav.forEach(item => {
    if (item.children) {
      nav.appendChild(buildDropdown(item.label, item.children.map(c => ({
        label: c.label,
        href: 'gallery.html?path=' + encodeURIComponent(c.path)
      }))));
    } else {
      const a = document.createElement('a');
      a.href = 'gallery.html?path=' + encodeURIComponent(item.path);
      a.className = 'nav-link';
      a.textContent = item.label;
      nav.appendChild(a);
    }
  });

  header.appendChild(nav);

  // Right: About dropdown, Contact, Instagram
  const right = document.createElement('div');
  right.className = 'header-right';

  right.appendChild(buildDropdown('About', [
    { label: 'Bio',              href: 'about.html?section=bio' },
    { label: 'Artist Statement', href: 'about.html?section=statement' },
    { label: 'CV',               href: 'about.html?section=cv' }
  ]));

  const contact = document.createElement('a');
  contact.href = 'contact.html';
  contact.className = 'nav-link';
  contact.textContent = 'Contact';
  right.appendChild(contact);

  const insta = document.createElement('a');
  insta.href = config.instagramUrl;
  insta.target = '_blank';
  insta.rel = 'noopener';
  insta.className = 'nav-instagram';
  insta.setAttribute('aria-label', 'Instagram');
  insta.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg>`;
  right.appendChild(insta);

  header.appendChild(right);

  // Mobile hamburger
  const burger = document.createElement('button');
  burger.className = 'nav-burger';
  burger.setAttribute('aria-label', 'Menu');
  burger.innerHTML = '<span></span><span></span><span></span>';
  burger.addEventListener('click', () => {
    header.classList.toggle('nav-open');
  });
  header.appendChild(burger);

  document.body.prepend(header);
}

function buildDropdown(label, items) {
  const wrap = document.createElement('div');
  wrap.className = 'nav-dropdown';

  const trigger = document.createElement('span');
  trigger.className = 'nav-label';
  trigger.textContent = label;
  wrap.appendChild(trigger);

  const menu = document.createElement('div');
  menu.className = 'dropdown-menu';
  items.forEach(item => {
    const a = document.createElement('a');
    a.href = item.href;
    a.textContent = item.label;
    menu.appendChild(a);
  });
  wrap.appendChild(menu);

  return wrap;
}

initNav();
```

---

## 6. `index.html` — Home Page

The home page shows one large featured image. Clicking it navigates to the gallery defined in `config.homeLinkTo`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kate Snow</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="page-home">
  <div class="home-image-wrap" id="homeLink">
    <img id="homeImg" alt="" class="home-image">
  </div>
  <script src="js/nav.js"></script>
  <script>
    (async () => {
      const config = await window.__configPromise;
      const img = document.getElementById('homeImg');
      const link = document.getElementById('homeLink');
      img.src = config.homeImage;
      img.alt = config.homeImageAlt;
      link.style.cursor = 'pointer';
      link.addEventListener('click', () => {
        location.href = 'gallery.html?path=' + encodeURIComponent(config.homeLinkTo);
      });
    })();
  </script>
</body>
</html>
```

**Home page visual behavior:**
- The image fills most of the viewport (see CSS section).
- The header sits at the top of the page, above the image.
- No text overlay on the image.

---

## 7. `gallery.html` — Gallery Grid

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gallery — Kate Snow</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="page-gallery">
  <main class="gallery-main">
    <h1 class="gallery-title" id="galleryTitle"></h1>
    <p class="gallery-description" id="galleryDescription"></p>
    <div class="gallery-grid" id="galleryGrid"></div>
  </main>
  <script src="js/nav.js"></script>
  <script src="js/gallery.js"></script>
</body>
</html>
```

### `js/gallery.js`

```javascript
// gallery.js

async function initGallery() {
  const params = new URLSearchParams(location.search);
  const galleryPath = decodeURIComponent(params.get('path') || '');
  if (!galleryPath) return;

  const data = await fetch(galleryPath + '/gallery.json').then(r => r.json());

  document.title = data.title + ' — Kate Snow';
  document.getElementById('galleryTitle').textContent = data.title;

  const desc = document.getElementById('galleryDescription');
  if (data.description) {
    desc.textContent = data.description;
  } else {
    desc.remove();
  }

  const grid = document.getElementById('galleryGrid');
  data.works.forEach(work => {
    const item = document.createElement('div');
    item.className = 'gallery-item';

    const img = document.createElement('img');
    img.src = galleryPath + '/images/' + work.filename;
    img.alt = work.title;
    img.loading = 'lazy';

    item.appendChild(img);
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => {
      location.href = 'work.html?path=' + encodeURIComponent(galleryPath) + '&id=' + encodeURIComponent(work.id);
    });

    grid.appendChild(item);
  });
}

initGallery();
```

**Gallery grid CSS behavior** (specified in section 10):
- CSS Grid, `repeat(auto-fill, minmax(280px, 1fr))`, gap 20px.
- Each `gallery-item` is a block. Images are `width: 100%; height: auto; display: block`.
- Natural aspect ratios are preserved (no cropping, no uniform height).
- On hover: image scales to 1.02 with `transition: transform 200ms ease`.

---

## 8. `work.html` — Individual Work Detail

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Work — Kate Snow</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="page-work">
  <main class="work-main">
    <div class="work-layout">
      <div class="work-image-col">
        <div class="work-image-wrap" id="workImageWrap">
          <img id="workImage" alt="" class="work-image">
        </div>
      </div>
      <div class="work-meta-col">
        <h1 class="work-title" id="workTitle"></h1>
        <dl class="work-metadata" id="workMeta"></dl>
        <div class="work-narrative" id="workNarrative"></div>
      </div>
    </div>
    <div class="work-nav">
      <a class="work-prev" id="workPrev" href="#">← Previous</a>
      <a class="work-next" id="workNext" href="#">Next →</a>
    </div>
  </main>
  <script src="js/nav.js"></script>
  <script src="js/loupe.js"></script>
  <script src="js/work.js"></script>
</body>
</html>
```

### `js/work.js`

```javascript
// work.js

async function initWork() {
  const params = new URLSearchParams(location.search);
  const galleryPath = decodeURIComponent(params.get('path') || '');
  const workId = decodeURIComponent(params.get('id') || '');
  if (!galleryPath || !workId) return;

  const data = await fetch(galleryPath + '/gallery.json').then(r => r.json());
  const idx = data.works.findIndex(w => w.id === workId);
  if (idx === -1) return;
  const work = data.works[idx];

  document.title = work.title + ' — Kate Snow';

  // Image
  const img = document.getElementById('workImage');
  img.src = galleryPath + '/images/' + work.filename;
  img.alt = work.title;

  // Wait for both the image and config to be ready, then init loupe
  const config = await window.__configPromise;
  const onImageReady = () => initLoupe(img, config.magnifier);
  if (img.complete && img.naturalWidth > 0) {
    onImageReady();
  } else {
    img.addEventListener('load', onImageReady, { once: true });
  }

  // Title
  document.getElementById('workTitle').textContent = work.title;

  // Metadata
  const meta = document.getElementById('workMeta');
  const fields = [
    { key: 'medium', label: 'Medium' },
    { key: 'size',   label: 'Size' },
    { key: 'date',   label: 'Date' }
  ];
  fields.forEach(f => {
    if (work[f.key]) {
      meta.insertAdjacentHTML('beforeend',
        `<div class="meta-row"><dt>${f.label}</dt><dd>${work[f.key]}</dd></div>`);
    }
  });

  // Price
  const priceHtml = formatPrice(work.price);
  if (priceHtml) {
    meta.insertAdjacentHTML('beforeend',
      `<div class="meta-row"><dt>Price</dt><dd>${priceHtml}</dd></div>`);
  }

  // Narrative — split on \n\n into paragraphs
  const narrativeEl = document.getElementById('workNarrative');
  if (work.narrative) {
    narrativeEl.innerHTML = work.narrative
      .split(/\n\n+/)
      .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  // Prev / Next
  const prevWork = data.works[idx - 1];
  const nextWork = data.works[idx + 1];
  const prevEl = document.getElementById('workPrev');
  const nextEl = document.getElementById('workNext');

  if (prevWork) {
    prevEl.href = 'work.html?path=' + encodeURIComponent(galleryPath) + '&id=' + encodeURIComponent(prevWork.id);
  } else {
    prevEl.style.visibility = 'hidden';
  }

  if (nextWork) {
    nextEl.href = 'work.html?path=' + encodeURIComponent(galleryPath) + '&id=' + encodeURIComponent(nextWork.id);
  } else {
    nextEl.style.visibility = 'hidden';
  }
}

function formatPrice(price) {
  if (!price) return '';
  const p = price.toString().trim();
  if (p === '') return '';
  if (/^sold$/i.test(p)) return '<span class="sold">Sold</span>';
  if (/^price available upon request$/i.test(p)) return 'Price available upon request';
  if (/^\d+(\.\d{2})?$/.test(p)) return '$' + Number(p).toLocaleString();
  return p;
}

initWork();
```

---

## 9. Loupe / Magnifier Lens (`js/loupe.js`)

The loupe is a circular `div` that overlays the artwork image. It follows the mouse and shows a zoomed region of the image using CSS `background-image`. If the image is already displayed at its native pixel resolution, the zoom will show individual pixels — this is intentional.

```javascript
// loupe.js

function initLoupe(imgElement, magnifierConfig) {
  const size = magnifierConfig.lensSize;    // e.g. 150
  const ratio = magnifierConfig.zoomRatio;  // e.g. 3

  const wrap = imgElement.parentElement;
  wrap.style.position = 'relative';

  const lens = document.createElement('div');
  lens.className = 'loupe-lens';
  lens.style.cssText = [
    'position: absolute',
    `width: ${size}px`,
    `height: ${size}px`,
    'border-radius: 50%',
    'border: 1px solid rgba(0,0,0,0.15)',
    'pointer-events: none',
    'display: none',
    `background-image: url(${imgElement.src})`,
    'background-repeat: no-repeat',
    'box-shadow: 0 2px 12px rgba(0,0,0,0.25)',
    'z-index: 50'
  ].join(';');
  wrap.appendChild(lens);

  function updateLens(e) {
    const rect = imgElement.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();

    // Cursor position relative to the image
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Background size = image display size × zoom ratio
    const bgW = imgElement.offsetWidth * ratio;
    const bgH = imgElement.offsetHeight * ratio;
    lens.style.backgroundSize = `${bgW}px ${bgH}px`;

    // Background position: shift so zoomed region is centered on cursor
    const bgX = -(x * ratio - size / 2);
    const bgY = -(y * ratio - size / 2);
    lens.style.backgroundPosition = `${bgX}px ${bgY}px`;

    // Lens position relative to wrap (not window)
    const lensX = e.clientX - wrapRect.left - size / 2;
    const lensY = e.clientY - wrapRect.top - size / 2;
    lens.style.left = lensX + 'px';
    lens.style.top = lensY + 'px';
  }

  imgElement.addEventListener('mouseenter', () => {
    lens.style.display = 'block';
    imgElement.style.cursor = 'none';
  });

  imgElement.addEventListener('mouseleave', () => {
    lens.style.display = 'none';
    imgElement.style.cursor = '';
  });

  imgElement.addEventListener('mousemove', updateLens);
}
```

---

## 10. `about.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>About — Kate Snow</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="page-about">
  <main class="about-main">
    <div class="about-content" id="aboutContent">
      <!-- content injected by about.js -->
    </div>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
  <script src="js/nav.js"></script>
  <script src="js/about.js"></script>
</body>
</html>
```

### `js/about.js`

```javascript
// about.js

async function initAbout() {
  const params = new URLSearchParams(location.search);
  const section = params.get('section') || 'bio';
  const content = document.getElementById('aboutContent');

  if (section === 'cv') {
    document.title = 'CV — Kate Snow';
    content.innerHTML = `
      <h1>CV</h1>
      <p><a href="content/about/cv.pdf" download class="cv-download">Download CV (PDF)</a></p>
      <iframe src="content/about/cv.pdf" class="cv-embed" title="Kate Snow CV"></iframe>
    `;
    return;
  }

  const fileMap = {
    bio: 'content/about/bio.md',
    statement: 'content/about/statement.md'
  };

  const file = fileMap[section] || fileMap['bio'];
  const md = await fetch(file).then(r => r.text());
  content.innerHTML = marked.parse(md);

  const titleMap = { bio: 'Bio', statement: 'Artist Statement' };
  document.title = (titleMap[section] || 'About') + ' — Kate Snow';
}

initAbout();
```

---

## 11. `contact.html`

Use Netlify Forms. The `netlify` attribute on the form and the hidden `form-name` input are required for Netlify's form detection at deploy time.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact — Kate Snow</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body class="page-contact">
  <main class="contact-main">
    <h1 class="contact-title">Contact</h1>
    <form name="contact" method="POST" netlify class="contact-form">
      <input type="hidden" name="form-name" value="contact">
      <div class="form-field">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" required autocomplete="name">
      </div>
      <div class="form-field">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required autocomplete="email">
      </div>
      <div class="form-field">
        <label for="message">Message</label>
        <textarea id="message" name="message" rows="6" required></textarea>
      </div>
      <button type="submit" class="form-submit">Send</button>
    </form>
  </main>
  <script src="js/nav.js"></script>
</body>
</html>
```

---

## 12. `css/style.css`

Implement all styles. The full CSS is specified below. Do not deviate from the visual design described. Use CSS custom properties for all colors and sizes so they are easy to adjust.

```css
/* ---- Google Font — must be first rule in the file ---- */
@import url('https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&display=swap');

/* ---- Custom Properties ---- */
:root {
  --color-bg:        #fafaf8;
  --color-text:      #1a1a1a;
  --color-nav:       #888;
  --color-nav-hover: #1a1a1a;
  --color-rule:      #e0e0e0;
  --color-meta-label:#888;
  --font-body:       'EB Garamond', 'Garamond', Georgia, serif;
  --font-nav:        'EB Garamond', 'Garamond', Georgia, serif;
  --header-height:   60px;
  --max-width:       1200px;
}

/* ---- Reset / Base ---- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { font-size: 16px; }

body {
  font-family: var(--font-body);
  background: var(--color-bg);
  color: var(--color-text);
  min-height: 100vh;
}

a { color: inherit; text-decoration: none; }

img { display: block; max-width: 100%; }

/* ---- Header ---- */
.site-header {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--header-height);
  display: flex;
  align-items: center;
  padding: 0 32px;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-rule);
  z-index: 200;
  gap: 32px;
}

.site-title {
  font-family: var(--font-nav);
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-text);
  white-space: nowrap;
  margin-right: auto;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 24px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-left: auto;
}

/* ---- Nav Links ---- */
.nav-link,
.nav-label {
  font-family: var(--font-nav);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-nav);
  cursor: pointer;
  transition: color 180ms ease;
  white-space: nowrap;
}

.nav-link:hover,
.nav-label:hover { color: var(--color-nav-hover); }

/* ---- Dropdowns ---- */
.nav-dropdown {
  position: relative;
  display: flex;
  align-items: center;
}

.dropdown-menu {
  display: none;
  position: absolute;
  /* No gap between trigger and menu — a gap would cause the menu to close
     when the mouse passes through it on the way down. Internal padding
     provides visual separation instead. */
  top: 100%;
  left: 0;
  background: var(--color-bg);
  border: 1px solid var(--color-rule);
  min-width: 160px;
  padding: 12px 0;
  z-index: 300;
}

.nav-dropdown:hover .dropdown-menu { display: block; }

.dropdown-menu a {
  display: block;
  padding: 8px 16px;
  font-family: var(--font-nav);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-nav);
  transition: color 180ms ease;
}

.dropdown-menu a:hover { color: var(--color-nav-hover); }

/* ---- Instagram icon ---- */
.nav-instagram { color: var(--color-nav); transition: color 180ms ease; }
.nav-instagram:hover { color: var(--color-nav-hover); }
.nav-instagram svg { display: block; }

/* ---- Mobile Burger ---- */
.nav-burger {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 22px;
  height: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin-left: auto;
}

.nav-burger span {
  display: block;
  height: 1px;
  background: var(--color-text);
}

@media (max-width: 768px) {
  .site-nav, .header-right { display: none; }
  .nav-burger { display: flex; }

  /* When open, header expands vertically to contain the nav items */
  .site-header.nav-open {
    height: auto;
    flex-wrap: wrap;
    padding-bottom: 20px;
    align-items: flex-start;
    padding-top: 0;
  }

  /* Title row stays full-width on its own line */
  .site-header.nav-open .site-title {
    height: var(--header-height);
    display: flex;
    align-items: center;
  }

  .site-header.nav-open .nav-burger {
    height: var(--header-height);
    align-items: center;
  }

  .site-header.nav-open .site-nav,
  .site-header.nav-open .header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 12px;
    padding-left: 0;
  }

  .dropdown-menu {
    position: static;
    border: none;
    padding: 4px 0 4px 16px;
    display: block;
  }
}

/* ---- Page body offset for fixed header ---- */
.page-gallery main,
.page-work main,
.page-about main,
.page-contact main {
  padding-top: calc(var(--header-height) + 40px);
}

/* ---- Home Page ---- */
.page-home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.home-image-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: calc(var(--header-height) + 32px) 32px 32px;
}

.home-image {
  max-height: calc(100vh - var(--header-height) - 64px);
  max-width: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
}

/* ---- Gallery Grid ---- */
.gallery-main {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
  padding-bottom: 80px;
}

.gallery-title {
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-nav);
  margin-bottom: 8px;
}

.gallery-description {
  font-size: 15px;
  line-height: 1.7;
  max-width: 640px;
  margin-bottom: 40px;
  color: var(--color-text);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.gallery-item {
  overflow: hidden;
}

.gallery-item img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 200ms ease;
}

.gallery-item:hover img { transform: scale(1.02); }

/* ---- Individual Work ---- */
.work-main {
  max-width: var(--max-width);
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
  padding-bottom: 80px;
}

.work-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}

@media (max-width: 768px) {
  .work-layout { grid-template-columns: 1fr; gap: 32px; }
}

.work-image-wrap {
  position: relative;
  display: block;
  width: 100%;
}

.work-image {
  width: 100%;
  height: auto;
  display: block;
}

/* ---- Metadata ---- */
.work-title {
  font-size: 18px;
  font-weight: 400;
  margin-bottom: 20px;
  letter-spacing: 0.02em;
}

.work-metadata {
  border-top: 1px solid var(--color-rule);
  padding-top: 16px;
  margin-bottom: 32px;
}

.meta-row {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  font-size: 13px;
}

.meta-row dt {
  color: var(--color-meta-label);
  min-width: 64px;
  font-weight: 400;
}

.meta-row dd { margin: 0; }

.sold { color: var(--color-meta-label); }

/* ---- Narrative ---- */
.work-narrative {
  font-size: 15px;
  line-height: 1.8;
  border-top: 1px solid var(--color-rule);
  padding-top: 24px;
}

.work-narrative p + p { margin-top: 1em; }

/* ---- Work Navigation ---- */
.work-nav {
  display: flex;
  justify-content: space-between;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--color-rule);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-nav);
}

.work-prev:hover, .work-next:hover { color: var(--color-nav-hover); }

/* ---- About ---- */
.about-main {
  max-width: 640px;
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
  padding-bottom: 80px;
}

.about-content h1 {
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-nav);
  margin-bottom: 32px;
}

.about-content p, .about-content li {
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 1em;
}

.cv-download {
  display: inline-block;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-nav);
  border-bottom: 1px solid var(--color-rule);
  padding-bottom: 2px;
  margin-bottom: 24px;
  transition: color 180ms ease;
}

.cv-download:hover { color: var(--color-nav-hover); }

.cv-embed {
  width: 100%;
  height: 80vh;
  border: 1px solid var(--color-rule);
}

/* ---- Contact ---- */
.contact-main {
  max-width: 480px;
  margin: 0 auto;
  padding-left: 32px;
  padding-right: 32px;
  padding-bottom: 80px;
}

.contact-title {
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-nav);
  margin-bottom: 32px;
}

.contact-form { display: flex; flex-direction: column; gap: 20px; }

.form-field { display: flex; flex-direction: column; gap: 6px; }

.form-field label {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-meta-label);
}

.form-field input,
.form-field textarea {
  font-family: var(--font-body);
  font-size: 15px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--color-rule);
  padding: 6px 0;
  color: var(--color-text);
  outline: none;
  transition: border-color 180ms ease;
  resize: vertical;
}

.form-field input:focus,
.form-field textarea:focus { border-color: var(--color-text); }

.form-submit {
  align-self: flex-start;
  font-family: var(--font-nav);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background: none;
  border: none;
  border-bottom: 1px solid var(--color-text);
  cursor: pointer;
  padding: 4px 0;
  color: var(--color-text);
  transition: color 180ms ease, border-color 180ms ease;
}

.form-submit:hover {
  color: var(--color-nav);
  border-color: var(--color-nav);
}
```

---

## 13. Implementation Order

Follow this order exactly. Test each step before moving on.

1. Create the full folder structure and all empty files.
2. Create `site-config.json` with the nav tree (section 3.1).
3. Create placeholder `gallery.json` files in all six gallery folders (paintings, prints, topsail, socorro, prescott, projects) — use the schema from section 3.2, empty `works` array.
4. Create placeholder `bio.md` and `statement.md` files.
5. Implement `css/style.css` (section 12) in full.
6. Implement `js/nav.js` (section 5.4).
7. Implement `index.html` (section 6). Test: header renders, featured image slot exists.
8. Implement `js/gallery.js` and `gallery.html` (section 7). Test: visiting `gallery.html?path=content/portfolio/paintings` renders an empty grid with the title "Paintings".
9. Implement `js/loupe.js` (section 9).
10. Implement `js/work.js` and `work.html` (section 8). Test: visiting `work.html?path=content/portfolio/paintings&id=paintings-001` renders correctly once a real work is added.
11. Implement `js/about.js` and `about.html` (section 10). Test all three sections (bio, statement, cv).
12. Implement `contact.html` (section 11).
13. The paintings gallery already has 9 real images in `content/portfolio/paintings/images/`: `10-scaled.png`, `11-scaled.png`, `12-1-scaled.png`, `13-scaled.png`, `14-scaled.png`, `15-1-scaled.png`, `16-scaled.png`, `17-scaled.png`, `18-Final.jpg`. Populate `content/portfolio/paintings/gallery.json` with a `works` entry for each of these 9 files, in this order. Assign sequential IDs `paintings-001` through `paintings-009` (matching the schema example in section 3.2). Set the `filename` to the actual filename and use placeholder values for `title` (e.g. `"Untitled 1"`), `medium` (e.g. `"Oil on canvas"`), `size` (e.g. `"TBD"`), `date` (e.g. `"2024"`), `price` (use `"price available upon request"`), and `narrative` (e.g. `"Narrative TBD."`). Test the full end-to-end flow: home → gallery grid → work detail (with loupe) → prev/next.
14. The home page image is already set to `content/portfolio/paintings/images/18-Final.jpg` in `site-config.json`. No placeholder image needs to be created — verify `18-Final.jpg` is present (it is) and the home page renders it correctly.

---

## 14. Deployment to Netlify

1. Push the entire site root to a GitHub repository.
2. On netlify.com: "Add new site" → "Import from Git" → select the repo → deploy. No build command needed, publish directory is `/` (root).
3. In Netlify site settings → Domain: add `katesnow.work` as a custom domain. Follow Netlify's DNS instructions.
4. The contact form works automatically because the HTML `<form netlify>` attribute is detected at deploy time. Netlify routes submissions to the account email; optionally configure email notifications in Netlify → Forms.

---

## 15. How Kate Adds New Content

**Add a new artwork to an existing gallery:**
1. Copy the image file into the appropriate `content/portfolio/<gallery>/images/` folder.
2. Open `content/portfolio/<gallery>/gallery.json` in a text editor.
3. Add a new object to the `works` array with all required fields.
4. Commit and push → Netlify auto-deploys.

**Add a new sub-gallery to EarthWorks (e.g., "Albuquerque"):**
1. Create `content/portfolio/earthworks/albuquerque/gallery.json` and `…/images/`.
2. In `site-config.json`, add `{ "label": "Albuquerque", "path": "content/portfolio/earthworks/albuquerque" }` to the `EarthWorks` children array.
3. Commit and push.

**Change the home featured image:**
1. Put the new image in any `images/` folder.
2. Edit `homeImage` and `homeImageAlt` in `site-config.json`.
3. Commit and push.

**Adjust the loupe size or zoom:**
Edit `magnifier.lensSize` and `magnifier.zoomRatio` in `site-config.json`.
