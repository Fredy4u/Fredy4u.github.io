// All controls share a single line weight and inherit the text color.
const icons = (() => {
  const cloud = 'M6 15a4.5 4.5 0 1 1 .3-9A6 6 0 0 1 18 8a3.6 3.6 0 0 1 .5 7H6Z';
  const paths = {
    rain: cloud+' M8 18l-1 2m6-2-2 4m7-4-1 2',
    snow: cloud+' M7 19h.2M12 21h.2M17 19h.2',
    clear: 'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z M18 2v5m-2.5-2.5h5',
    day: 'M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    menu:'M3 7h18M3 12h18M3 17h18',
    full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
    exit:'M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5',
    close:'M6 6l12 12M6 18 18 6',
    left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',external:'M5 19 19 5M6 5h13v13',
    pc:'M2 4h20v13H2z M7 21h10m-5-4v4M7 8l3 2.5L7 13m5 0h4',
    note:'M9 17V5l12-3v14m-12 1a3.5 3 0 1 1-.01-.01M21 16a3.5 3 0 1 1-.01-.01',
    books:'M3 3h4v18H3z M10 3v18M13 4l4-1 4 17-4 1z',
    pad:'M8 6h8q4 0 5 5l1 6q0 5-6-1H8q-6 6-6 1l1-6q1-5 5-5ZM7 9v4m-2-2h4m6 1h.2m2-2h.2',
    book:'M12 6C10 4 5 4 2 4v14q7 0 10 2 4-2 10-2V4q-7 0-10 2v14',
    heart:'M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z',
  };
  function icon(name) {
    const shape = name==='github'
      ? '<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-3.47 21.44c.55.1.75-.24.75-.53v-2.06c-3.06.67-3.7-1.3-3.7-1.3-.5-1.26-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13 1 1.69 2.58 1.2 3.2.92.1-.72.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.45 0-1.2.42-2.19 1.13-2.96-.11-.28-.49-1.4.1-2.92 0 0 .93-.3 3.03 1.13 1.76-.48 3.68-.48 5.5 0 2.1-1.43 3.03-1.13 3.03-1.13.59 1.52.21 2.64.1 2.92.71.77 1.13 1.76 1.13 2.96 0 4.24-2.57 5.17-5.02 5.45.4.34.75 1.01.75 2.04v3.02c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"/>'
      : '<path d="'+paths[name]+'"/>';
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+shape+'</svg>';
  }
  function fill(el) {
    for (const node of el.querySelectorAll('[data-icon]')) node.innerHTML=icon(node.dataset.icon);
  }
  return {icon,fill};
})();
