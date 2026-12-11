const figureDialog = document.querySelector('.figure-dialog');

if (figureDialog && typeof figureDialog.showModal === 'function') {
  const fullImage = figureDialog.querySelector('img');
  const caption = figureDialog.querySelector('figcaption');
  let activeLink;

  for (const figureLink of document.querySelectorAll('.figure-link')) {
    figureLink.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activeLink = figureLink;
      fullImage.src = figureLink.href;
      fullImage.alt = figureLink.querySelector('img').alt;
      caption.textContent = figureLink.closest('figure').querySelector('figcaption').textContent;
      figureDialog.showModal();
    });
  }

  figureDialog.addEventListener('close', () => {
    fullImage.removeAttribute('src');
    activeLink?.focus();
  });
}
