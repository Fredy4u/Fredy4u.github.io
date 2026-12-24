const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Start with the unfiltered wallpaper, including on Christmas Day.
const state = {day:false, weather:'clear', holiday:false, motion:!reduced.matches};
const forecasts = {rain:'小雨', snow:'小雪', clear:'晴朗'};
const viewport = $('#viewport'), room = $('#room'), modal = $('#modal');
const renderWeather = createWeather();
const titles = {
  about:'关于我', code:'编程项目', music:'音乐空间', books:'阅读记录',
  games:'游戏收藏', blog:'博客随笔', letter:'圣诞来信', directory:'房间菜单'
};
const faces = ['呼噜呼噜……','再睡五分钟。','喵！','尾巴是禁止触摸区。','好吧，你可以坐在这里。'];
let pats = 0, noticeTimer, catTimer;
buildRoom();
icons.fill(document);

const television = $('#television');
// Channel zero reveals the unlit glass and reflections in the wallpaper.
const channels = [null, ...television.querySelectorAll('img')];
let channel = 0;
function tuneTV(index) {
  if (channels[channel]) channels[channel].hidden = true;
  channel = index % channels.length;
  const current = channels[channel];
  television.hidden = !current;
  if (current) current.hidden = false;
  const action = channel === channels.length-1 ? '关闭电视' : '切换下一张';
  $('#item-tv button').setAttribute('aria-label',current ? '当前显示《'+current.alt+'》，'+action : '打开电视');
}
tuneTV(0);

function tick() {
  const time = new Date().toTimeString().slice(0,5);
  if ($('#clock').dateTime !== time) {
    $('#clock').dateTime = time;
    $('#clock').setAttribute('aria-label',time);
    $('#clock').textContent = time;
  }
}
tick();
setInterval(tick,10000);

function showNotice(message) {
  const notice = $('#notice');
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(()=>notice.classList.remove('visible'),1800);
}

function updateRoom() {
  const {day, weather, holiday, motion} = state;
  document.body.classList.toggle('day',day);
  document.body.classList.toggle('cloudy',weather!=='clear');
  document.body.classList.toggle('still',!motion);
  $('.season').hidden = !holiday;
  $('#cycle').setAttribute('aria-label',day?'切换到夜晚':'切换到白天');
  $('#forecast').innerHTML = icons.icon(day && weather==='clear'?'day':weather)+'<span>'+forecasts[weather]+'</span>';
  $('#forecast').setAttribute('aria-label','切换天气 · 当前'+forecasts[weather]);
  renderWeather(weather,day,motion);
  const values = {light:day?'白天':'夜晚',window:forecasts[weather],holiday:holiday?'开启':'关闭',motion:motion?'开启':'关闭'};
  for (const node of document.querySelectorAll('.settings button')) node.querySelector('span').textContent=values[node.dataset.action];
}
updateRoom();
reduced.addEventListener('change',()=>{state.motion=!reduced.matches;updateRoom()});

function petCat() {
  clearTimeout(catTimer);
  const bubble = $('#bubbles');
  bubble.innerHTML = icons.icon('heart')+faces[pats++ % faces.length];
  bubble.classList.add('visible');
  positionBubble();
  catTimer=setTimeout(()=>bubble.classList.remove('visible'),2300);
}

function positionBubble() {
  const bubble = $('#bubbles');
  if (!bubble.classList.contains('visible')) return;
  const cat = $('#item-cat button');
  const catX = cat.offsetLeft + cat.offsetWidth / 2;
  bubble.style.top = (cat.offsetTop - 10)+'px';
  const margin = bubble.offsetWidth / 2 + 10;
  const x = Math.min(viewport.scrollLeft + viewport.clientWidth - margin,
    Math.max(viewport.scrollLeft + margin, catX));
  const offset = Math.min(margin-24,Math.max(24-margin,catX-x));
  bubble.style.left = x+'px';
  bubble.style.setProperty('--tail',offset+'px');
  bubble.style.visibility = Math.abs(catX-x)>margin+60?'hidden':'visible';
}

function interact(id) {
  if (titles[id]) return openPage(id);
  if (id==='cat') return petCat();
  if (id==='tv') return tuneTV(channel+1);
  if (id==='window') state.weather = {rain:'snow',snow:'clear',clear:'rain'}[state.weather];
  if (id==='light') {
    state.day = !state.day;
  }
  if (id==='holiday') {
    state.holiday = !state.holiday;
    state.weather = state.holiday?'snow':'clear';
  }
  if (id==='motion') state.motion = !state.motion;
  updateRoom();
}

function fretboard() {
  const positions = [['A','','','C'],['E','','','G'],['C','','D','E♭'],['G','','A',''],['D','E♭','E',''],['A','','','C']];
  const degrees = {A:'1 · 根音',C:'♭3 · 小三度',D:'4 · 纯四度','E♭':'♭5 · 蓝调音',E:'5 · 纯五度',G:'♭7 · 小七度'};
  const board = $('#fretboard');
  board.innerHTML = '<span></span>'+[5,6,7,8].map(n=>'<small>'+n+' 品</small>').join('');
  positions.forEach((row,i)=>{
    board.insertAdjacentHTML('beforeend','<small>'+(i+1)+' 弦</small>');
    row.forEach((note,j)=>{
      const cell = document.createElement('span');
      if (note) {
        const b=document.createElement('button');
        b.textContent=note;
        b.setAttribute('aria-label',(i+1)+' 弦 '+(j+5)+' 品 '+note);
        b.onclick=()=>{
          for (const el of board.querySelectorAll('button')) el.setAttribute('aria-pressed',String(el.textContent===note));
          $('#note').textContent=note+'　'+degrees[note];
        };
        cell.append(b);
      }
      board.append(cell);
    });
  });
  board.querySelector('button').click();
}

function gameShelf(content) {
  const choices=content.querySelectorAll('.game-picker button');
  for (const choice of choices) {
    choice.onclick=()=>{
      for (const button of choices) {
        const active=choice===button;
        button.setAttribute('aria-pressed',String(active));
        document.getElementById(button.getAttribute('aria-controls')).hidden=!active;
      }
      content.scrollTop=0;
    };
  }
}

function openPage(id) {
  const back = modal.open && id!=='directory';
  const subtitles={about:'Portrait',code:'Projects',music:'Music',books:'Bookshelf',games:'Arcade',blog:'Journal',letter:'December',directory:'Fred’s Room'};
  $('#subtitle').textContent=subtitles[id];
  $('#title').textContent = titles[id];
  modal.dataset.page=id;
  $('.back').hidden = !back;
  const content = $('#content');
  content.replaceChildren($('#'+id).content.cloneNode(true));
  icons.fill(content);
  if (id==='directory') updateRoom();
  if (id==='music') fretboard();
  if (id==='games') gameShelf(content);
  if (!modal.open) modal.showModal();
  else $('.close').focus();
  content.scrollTop=0;
}
$('.back').onclick=()=>openPage('directory');
modal.addEventListener('click', e=>{
  if (e.target!==modal) return;
  const r=modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
});
document.addEventListener('click', e=>{
  const trigger = e.target.closest('[data-action],[data-open]');
  if (trigger) interact(trigger.dataset.action||trigger.dataset.open);
});
$('#cycle').onclick=()=>interact('light');
$('#forecast').onclick=()=>interact('window');

const left = $('#previous'), right = $('#next');
function arrowState() {
  const width=viewport.clientWidth, offset=viewport.scrollLeft;
  left.disabled = offset<2;
  right.disabled = viewport.scrollWidth-offset-width<2;
  positionBubble();
}
let lastRange;
function fit() {
  const range = viewport.scrollWidth-viewport.clientWidth;
  if (lastRange!==range) {
    // Center the room, but leave space beside the cat's face on narrow phones.
    const catEdge = $('#item-cat button').offsetLeft - viewport.clientWidth * .08;
    viewport.scrollLeft = Math.min(range/2,catEdge);
    lastRange=range;
  }
  left.hidden = right.hidden = range<=2;
  arrowState();
}
function pan(sign) {
  viewport.scrollBy({left:sign*viewport.clientWidth*0.68,behavior:state.motion?'smooth':'instant'});
}
left.onclick=()=>pan(-1);
right.onclick=()=>pan(1);
viewport.addEventListener('scroll',arrowState);
new ResizeObserver(fit).observe(viewport);
fit();

const fullscreen = $('#full');
function fullIcon() {
  const active=!!document.fullscreenElement;
  fullscreen.innerHTML = icons.icon(active?'exit':'full');
  fullscreen.setAttribute('aria-label',active?'退出全屏':'进入全屏');
}
fullscreen.hidden=!document.fullscreenEnabled;
fullIcon();
fullscreen.onclick=async()=>{
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {showNotice('当前浏览器不支持全屏')}
};
document.addEventListener('fullscreenchange',fullIcon);
document.addEventListener('keydown',e=>{
  if (modal.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
    e.preventDefault();
    pan(e.key==='ArrowLeft'?-1:1);
  }
});
