// Tiny bitmap lettering and icons keep the room independent of web fonts.
const pixels = (() => {
  const letters = {
    F:'111111/111111/110000/111110/111110/110000/110000/110000',
    r:'00000/00000/11011/11111/11000/11000/11000/11000',
    e:'000000/000000/011110/110011/111111/110000/110001/011111',
    d:'000011/000011/011111/110011/110011/110011/110011/011111',
    "'":'11/11/10/00/00/00/00/00',
    s:'00000/00000/01111/11000/01110/00011/00011/11110',
    ' ':'000',
    R:'111110/110011/110011/111110/111100/110110/110011/110011',
    o:'000000/000000/011110/110011/110011/110011/110011/011110',
    m:'00000000/00000000/11111110/11011011/11011011/11011011/11011011/11011011',
    0:'01110/11011/11011/11011/11011/11011/01110',
    1:'00110/01110/00110/00110/00110/00110/01111',
    2:'11110/00011/00011/01110/11000/11000/11111',
    3:'11110/00011/00011/01110/00011/00011/11110',
    4:'11011/11011/11011/11111/00011/00011/00011',
    5:'11111/11000/11000/11110/00011/00011/11110',
    6:'01111/11000/11000/11110/11011/11011/01110',
    7:'11111/00011/00011/00110/01100/01100/01100',
    8:'01110/11011/11011/01110/11011/11011/01110',
    9:'01110/11011/11011/01111/00011/00011/11110',
    ':':'00/11/11/00/11/11/00'
  };
  function label(text) {
    let x = 0, path = '';
    for (const c of text) {
      const rows = letters[c].split('/');
      rows.forEach((line,y) => {
        for (const run of line.matchAll(/1+/g)) path += 'M'+(x+run.index)+' '+y+'h'+run[0].length+'v1h-'+run[0].length+'z';
      });
      x += rows[0].length+1;
    }
    return '<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+(x-1)+' '+(text.includes(':')?7:8)+'"><path fill="currentColor" d="'+path+'"/></svg>';
  }
  const clouds = '<path fill="#9bbafa" d="M1 9V6h2V5h2V3h2V2h4v2h2v2h2v4H1z"/><path fill="#e5f8ff" d="M1 8V6h2V5h2V3h2V2h4v2H8v1H6v2H3v1z"/>';
  const icons = {
    rain:clouds+'<path fill="#71dfff" d="M4 11h2v2H5v2H3v-2h1zm4 0h2v2H9v2H7v-2h1zm4 0h2v2h-1v2h-2v-2h1z"/>',
    snow:clouds+'<path fill="#ebffff" d="M2 11h2v2H2zm5 2h2v2H7zm5-2h2v2h-2z"/>',
    clear:'<path fill="#ffdf7b" d="M6 0h2v4h1v2h2v2h3v1h-3v2H9v2H8v3H6v-3H5v-2H3V9H0V8h3V6h2V4h1zm7 0h1v2h2v1h-2v2h-1V3h-2V2h2z"/>',
    night:'<path fill="#ffc359" d="M8 1H6v1H4v2H2v2H1v5h1v2h2v1h2v1h5v-1h2v-2h1v-2h-3V9H9V7H7V3h1z"/><path fill="#fff1a5" d="M8 1H6v1H4v2H3v6h2v2h2v1h5v-1h1v-1h1v-1h-3V9H9V7H7V3h1zm4 0h1v2h2v1h-2v2h-1V4h-2V3h2z"/>',
    day:'<path fill="#ffc549" d="M7 0h2v3H7zm0 13h2v3H7zM0 7h3v2H0zm13 0h3v2h-3zM2 2h2v2H2zm10 10h2v2h-2zM2 12h2v2H2zM12 2h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"/>',
    menu:'M1 2h14v2H1zm0 5h14v2H1zm0 5h14v2H1z',
    full:'M1 1h6v2H3v4H1zm8 0h6v6h-2V3H9zM1 9h2v4h4v2H1zm12 0h2v6H9v-2h4z',
    exit:'M5 1h2v6H1V5h4zm4 0h2v4h4v2H9zM1 9h6v6H5v-4H1zm8 0h6v2h-4v4H9z',
    close:'M2 2h2v2H2zm2 2h2v2H4zm2 2h4v4H6zm4-2h2v2h-2zm2-2h2v2h-2zM4 10h2v2H4zm-2 2h2v2H2zm8-2h2v2h-2zm2 2h2v2h-2z',
    left:'M9 2h3v2H9zM7 4h3v2H7zM5 6h3v4H5zm2 4h3v2H7zm2 2h3v2H9z',
    hand:'<path fill="#160f2c" d="M4 1h3v1h1v3h3v1h2v1h2v6h-1v3H5v-2H4v-1H3v-2H2v-1H1V7h2V2h1z"/><path fill="#fff9dd" d="M4 2h3v7h1V6h1v3h1V7h1v2h1V8h2v4h-1v2H6v-1H5v-1H4v-2H3V9H2V8h2z"/><path fill="#c5b9ea" d="M6 3h1v6H6zm7 6h1v3h-1v2H6v-1h6v-1h1z"/><path fill="#a995fc" d="M6 14h7v2H6z"/>',
    pc:'M1 1H15V12H1z M3 3V10H13V3z M0 13H16V15H0z',
    note:'M6 3h4V2h5v10h-1v1h-3v-1h-1V9h3V5H9v1H7v8H6v1H2v-1H1v-3h1v-1h3V3z',
    books:'M1 2h3v12H1zm4 2h3v10H5zm4-1h3v3h1v3h1v3h1v2h-3v-2h-1V9h-1V6H9z',
    pad:'M3 4h10v1h1v2h1v6h-3v-1h-1v-2H5v2H4v1H1V7h1V5h1z M4 6v1H3v1h1v1h1V8h1V7H5V6z M10 7v2h1V7z M12 6v2h1V6z',
    book:'M1 3h5v1h1v1h2V4h1V3h5v10h-5v1H6v-1H1z M3 5v6h3V5z M10 5v6h3V5z',
    heart:'<path fill="#ff879e" d="M3 2h3v1h1v1h2V3h1V2h3v1h2v2h1v3h-2v2h-2v2h-2v2H6v-2H4v-2H2V8H0V5h1V3h2z"/>'
  };
  icons.right = '<g transform="translate(16 0) scale(-1 1)"><path d="'+icons.left+'"/></g>';
  function icon(name) {
    const art = icons[name];
    return '<svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges">'+
      (art.startsWith('<') ? art : '<path d="'+art+'"/>')+'</svg>';
  }
  function fill(root) {
    for (const el of root.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
  }
  return {label,icon,fill};
})();
