(() => {
  const dialog = document.querySelector('#shot-viewer');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('#shot-image');
  const zoom = dialog.querySelector('#shot-zoom');
  const area = dialog.querySelector('.shot-scroll');
  let source;
  function setZoom(active) {
    dialog.classList.toggle('zoomed', active);
    zoom.setAttribute('aria-pressed', String(active));
    zoom.textContent = active ? 'Zoom out' : 'Zoom in';
    area.scrollTop = area.scrollLeft = 0;
  }
  for (const link of document.querySelectorAll('a[data-screenshot]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      source = link;
      image.alt = link.querySelector('img')?.alt || link.dataset.alt || link.textContent.trim();
      image.src = link.dataset.imageSrc;
      setZoom(false);
      document.documentElement.classList.add('shot-open');
      dialog.showModal();
    });
  }
  zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') === 'false'));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('shot-open');
    image.removeAttribute('src');
    source?.focus({ preventScroll: true });
    source = undefined;
  });
})();
