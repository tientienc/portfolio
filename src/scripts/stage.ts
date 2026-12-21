// Opens, swaps and closes the stacks. The address (#pottery) is the source of
// truth, so links and the browser's back button work. CSS does the movement.

const stage = document.querySelector<HTMLElement>('[data-stage]')!;
const intro = stage.querySelector<HTMLElement>('[data-intro]')!;
const stacks = [...stage.querySelectorAll<HTMLElement>('[data-stack]')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)');

const find = (id?: string) => stacks.find((stack) => stack.dataset.stack === id);
const fromAddress = () => find(location.hash.slice(1))?.dataset.stack;

let current: string | undefined;

// The camera travels by however far the chosen stack is from the middle of the
// screen, so the canvas always moves toward it. Home is always the same place.
const layers = stage.querySelectorAll<HTMLElement>('[data-camera]');
const camera = { x: 0, y: 0 };

// Going straight from one open stack to another, the background only hints at the
// direction. Sliding the whole screen as well as two sets of cards is dizzying.
const swapDrift = 0.25;

function moveCamera(to?: HTMLElement, swapping = false) {
  if (to) {
    const amount = swapping ? swapDrift : 1;
    const box = to.querySelector('.hit')!.getBoundingClientRect();
    camera.x += (box.x + box.width / 2 - innerWidth / 2) * amount;
    camera.y += (box.y + box.height / 2 - innerHeight / 2) * amount;
  } else {
    camera.x = 0;
    camera.y = 0;
  }
  for (const layer of layers) {
    layer.style.setProperty('--cam-x', `${camera.x}px`);
    layer.style.setProperty('--cam-y', `${camera.y}px`);
  }
}

function layOut(next?: string) {
  current = next;
  if (next) stage.dataset.open = next;
  else delete stage.dataset.open;
  intro.inert = Boolean(next);

  let slot = 0;
  for (const stack of stacks) {
    const isOpen = stack.dataset.stack === next;
    stack.dataset.state = !next ? 'home' : isOpen ? 'open' : 'corner';
    stack.querySelector<HTMLElement>('[data-contents]')!.inert = !isOpen;
    if (next && !isOpen) stack.style.setProperty('--slot', String(slot++));
  }
}

function update() {
  const next = fromAddress();
  if (next === current) return;
  const previous = find(current);
  const swapping = Boolean(previous && next);
  stage.toggleAttribute('data-swap', swapping);
  moveCamera(find(next), swapping);
  // On phones a swap also jumps from the bottom of the page back to the top, so
  // fade to the new stack rather than scrolling past everything in motion.
  const fade = calm.matches || (phone.matches && swapping);
  if (fade) delete stage.dataset.ready;
  layOut(next);
  if (fade) ready();

  if (fade) stage.animate([{ opacity: 0 }, { opacity: 1 }], 350);

  // Move keyboard focus along with the visitor.
  const target = next
    ? find(next)?.querySelector<HTMLElement>('[data-heading]')
    : previous?.querySelector<HTMLElement>('[data-opener]');
  target?.focus({ preventScroll: true });

  if (phone.matches) {
    const top = next ? 0 : phoneScrollTo(previous);
    scrollTo({ top, behavior: fade ? 'auto' : 'smooth' });
  }
}

// On phones, going back returns to the stack you came from. Work out where it
// will land, since it is still moving at this point.
function phoneScrollTo(stack?: HTMLElement) {
  if (!stack) return 0;
  const unit = Math.min(innerWidth / 390, 1.3);
  return (395 + stacks.indexOf(stack) * 262) * unit - innerHeight / 2;
}

function go(id?: string) {
  if (id === current) return;
  history.pushState(null, '', id ? `#${id}` : location.pathname + location.search);
  update();
}

stage.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  const link = (event.target as Element).closest('[data-opener], [data-back]');
  if (!link) return;
  event.preventDefault();
  go(link.matches('[data-back]') ? undefined : link.closest<HTMLElement>('[data-stack]')!.dataset.stack);
});

addEventListener('keydown', (event) => {
  if (event.key === 'Escape') go();
});
addEventListener('popstate', update);
addEventListener('hashchange', update);

// Positions follow the window size directly, without springing after it.
let settle = 0;
const ready = () => {
  clearTimeout(settle);
  settle = window.setTimeout(() => (stage.dataset.ready = ''), 120);
};
addEventListener('resize', () => {
  delete stage.dataset.ready;
  ready();
});

layOut(fromAddress());
ready();

export {};
