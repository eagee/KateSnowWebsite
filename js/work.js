// work.js

async function initWork() {
  const params = new URLSearchParams(location.search);
  const galleryPath = decodeURIComponent(params.get('path') || '');
  const workId     = decodeURIComponent(params.get('id')   || '');
  if (!galleryPath || !workId) return;

  const data = await fetch(galleryPath + '/gallery.json').then(r => r.json());
  const idx  = data.works.findIndex(w => w.id === workId);
  if (idx === -1) return;
  const work = data.works[idx];

  document.title = work.title + ' — Kate Snow';

  // Close button → back to the gallery this work came from
  document.getElementById('workClose').href =
    'gallery.html?path=' + encodeURIComponent(galleryPath);

  // Image
  const img = document.getElementById('workImage');
  img.src = galleryPath + '/images/' + work.filename;
  img.alt = work.title;

  // Loupe + orientation layout — wait for image dimensions and config
  const config = await window.__configPromise;
  const onImageReady = () => {
    initLoupe(img, config.magnifierWork || config.magnifier);
    if (img.naturalWidth > img.naturalHeight) {
      document.querySelector('.work-layout').classList.add('work-layout--landscape');
    }
  };
  if (img.complete && img.naturalWidth > 0) {
    onImageReady();
  } else {
    img.addEventListener('load', onImageReady, { once: true });
  }

  // Title
  document.getElementById('workTitle').textContent = work.title;

  // Metadata — rendered as plain lines (labels hidden via CSS, values only)
  const meta = document.getElementById('workMeta');
  const fields = [
    { key: 'medium', label: 'Medium' },
    { key: 'size',   label: 'Size'   },
    { key: 'date',   label: 'Date'   }
  ];
  fields.forEach(f => {
    if (work[f.key]) {
      meta.insertAdjacentHTML('beforeend',
        `<div class="meta-row"><dt>${f.label}</dt><dd>${work[f.key]}</dd></div>`);
    }
  });

  const priceHtml = formatPrice(work.price);
  if (priceHtml) {
    meta.insertAdjacentHTML('beforeend',
      `<div class="meta-row"><dt>Price</dt><dd>${priceHtml}</dd></div>`);
  }

  // Narrative
  const narrativeEl = document.getElementById('workNarrative');
  if (work.narrative) {
    narrativeEl.innerHTML = work.narrative
      .split(/\n\n+/)
      .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  // Prev / Next arrows
  const prevWork = data.works[idx - 1];
  const nextWork = data.works[idx + 1];
  const prevEl   = document.getElementById('workPrev');
  const nextEl   = document.getElementById('workNext');

  if (prevWork) {
    prevEl.href = 'work.html?path=' + encodeURIComponent(galleryPath) +
                  '&id=' + encodeURIComponent(prevWork.id);
  } else {
    prevEl.style.visibility = 'hidden';
  }

  if (nextWork) {
    nextEl.href = 'work.html?path=' + encodeURIComponent(galleryPath) +
                  '&id=' + encodeURIComponent(nextWork.id);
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
