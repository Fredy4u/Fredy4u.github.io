const snow = document.querySelector('#snow');
const weather = document.querySelector('#weather');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

for (let i = 0; i < 76; i++) {
  const flake = document.createElement('span');
  const size = 1 + Math.random() ** 2 * 4;
  flake.style.cssText = `left:${Math.random() * 104}%;width:${size}px;
    opacity:${0.25 + Math.random() * 0.6};animation-duration:${56 / size}s;
    animation-delay:-${Math.random() * 56}s`;
  snow.append(flake);
}

function setSnow(enabled) {
  snow.hidden = !enabled;
  weather.setAttribute('aria-pressed', String(enabled));
  weather.title = enabled ? '暂停飘雪' : '开启飘雪';
}
setSnow(!motion.matches);
motion.addEventListener('change', () => setSnow(!motion.matches));
weather.onclick = () => setSnow(snow.hidden);

for (const trigger of document.querySelectorAll('[data-open]')) {
  const dialog = document.getElementById(trigger.dataset.open);
  trigger.onclick = () => dialog.showModal();
  dialog.onclick = event => {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
}
