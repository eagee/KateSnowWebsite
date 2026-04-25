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
