// Agrandissement des photographies de présentation.
(() => {
  const buttons = document.querySelectorAll('.gallery button');
  if (!buttons.length) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-lightbox';
  dialog.setAttribute('aria-label', 'Photo agrandie — cliquer pour fermer');
  const image = document.createElement('img');
  dialog.append(image);
  document.body.append(dialog);

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      image.src = thumbnail.src;
      image.alt = thumbnail.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', () => dialog.close());
})();
