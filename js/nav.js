// nav.js — included on every page via <script src="js/nav.js"></script>

// Set the promise synchronously so any page script can `await window.__configPromise`
// without polling. nav.js is always loaded first, so this is always set before other
// scripts run.
window.__configPromise = fetch('site-config.json')
  .then(r => { if (!r.ok) throw new Error('site-config.json not found — make sure you are running a local server (e.g. python -m http.server) and not opening the file directly.'); return r.json(); })
  .catch(err => { console.error('[Kate Snow site]', err.message); return null; });

async function initNav() {
  const config = await window.__configPromise;
  if (!config) return; // fetch failed — error already logged above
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
