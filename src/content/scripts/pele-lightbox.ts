import { enableZoom, type Zoom } from 'pele/core';

const dialog = document.createElement('dialog');
dialog.className = 'pele-lightbox';
dialog.setAttribute('aria-label', 'Diagram');

const stage = document.createElement('div');
stage.className = 'pele-lightbox-stage';

const closeButton = document.createElement('button');
closeButton.type = 'button';
closeButton.className = 'pele-lightbox-close';
closeButton.setAttribute('aria-label', 'Close');
closeButton.textContent = '×';
closeButton.addEventListener('click', () => dialog.close());

dialog.append(stage, closeButton);
document.body.append(dialog);

let zoom: Zoom | undefined;

dialog.addEventListener('close', () => {
  zoom?.destroy();
  zoom = undefined;
  stage.replaceChildren();
});

// Close on backdrop clicks only: a click on the stage can end a pan drag.
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

function open(figure: Element) {
  const svg = figure.querySelector('svg');
  if (!svg) return;
  stage.replaceChildren(svg.cloneNode(true));
  dialog.showModal();
  zoom = enableZoom(stage, { always: true });
}

for (const figure of document.querySelectorAll('.pele-diagram')) {
  figure.setAttribute('tabindex', '0');
  figure.setAttribute('role', 'button');
}

document.addEventListener('click', (event) => {
  const figure = (event.target as Element).closest('.pele-diagram');
  if (figure) open(figure);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const figure = (event.target as Element).closest('.pele-diagram');
  if (!figure) return;
  event.preventDefault();
  open(figure);
});
