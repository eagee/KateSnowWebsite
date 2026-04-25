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
