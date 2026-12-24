// Artwork coordinates (1672 × 941). One outline per clickable object.
// The hit area can be more generous than the highlight, especially on touchscreens.
const objects = [
  {id:'window', label:'切换天气', pin:[835,207],
    outline:'500,105 1165,105 1191,255 1181,401 1166,402 1160,375 1131,353 1099,354 1085,361 1075,354 1066,365 1055,365 1040,358 1040,377 1033,389 1040,403 910,403 907,399 756,399 756,403 574,403 564,373 533,369 525,399 486,399 482,252'},
  {id:'books', label:'阅读记录', pin:[194,305],
    outline:'14,161 388,161 388,574 127,574 127,540 14,540'},
  {id:'code', label:'编程项目', pin:[834,388],
    outline:'756,401 911,401 911,524 919,524 919,558 930,585 734,585 741,558 741,525 755,525 755,510 745,510 745,435 756,435'},
  {id:'games', label:'游戏收藏', pin:[1280,670],
    outline:'1233,687 1364,687 1390,711 1390,793 1354,821 1243,821 1211,839 1209,845 1298,845 1308,873 1290,890 1241,880 1202,888 1194,868 1202,835 1111,831 1111,794 1150,774 1151,753 1217,753 1217,782 1233,782',
    hit:'1220,672 1391,672 1391,898 1100,898 1100,740 1220,740'},
  {id:'music', label:'音乐空间', pin:[1448,529],
    outline:'1460,408 1482,409 1482,426 1459,450 1430,609 1445,615 1459,598 1466,619 1449,648 1462,685 1457,731 1420,756 1390,756 1389,703 1342,683 1368,640 1372,575 1380,560 1396,564 1394,598 1406,600 1439,468 1434,453',
    hit:'1427,399 1494,399 1469,561 1469,769 1391,769 1391,702 1333,684 1359,541 1400,541'},
  {id:'blog', label:'博客随笔', pin:[604,516],
    outline:'530,552 547,542 578,537 599,545 619,539 658,541 678,584 616,588 615,616 605,616 601,588 532,588',
    hit:'528,536 573,522 655,524 687,578 687,618 528,618'},
  {id:'light', label:'切换昼夜', pin:[549,350],
    outline:'456,443 529,390 533,369 557,367 570,397 593,401 620,433 601,448 545,463 529,458 536,413 464,456 500,528 492,549 525,552 524,569 458,569 459,552 480,549 478,525 446,463 441,446',
    hit:'437,435 525,367 571,361 631,418 629,470 482,470 529,548 529,571 437,571'},
  {id:'cat', label:'摸摸猫', pin:[1104,338],
    outline:'1034,391 1040,377 1039,357 1055,364 1068,364 1077,354 1084,362 1107,353 1137,353 1160,370 1171,393 1164,414 1042,414',
    hit:'1020,350 1177,343 1177,422 1020,422'},
  {id:'letter', label:'圣诞来信', pin:[448,609],
    outline:'448,571 463,601 493,606 466,634 495,680 480,680 523,749 500,749 550,814 530,820 533,876 360,876 366,821 343,813 394,749 373,749 417,680 403,680 434,634 405,606 435,601',
    hit:'407,575 490,575 559,880 337,880'}
];

const $ = selector => document.querySelector(selector);
const W = 1672, H = 941;
const pct = (coord, size) => (100 * coord/size)+'%';
function polygon(points) {
  return 'polygon('+points.split(' ').map(s=>{
    const [x,y] = s.split(',');
    return pct(x,W)+' '+pct(y,H);
  }).join(',')+')';
}

function buildRoom() {
  objects.forEach(({id,label,pin:[x,y],outline,hit},i)=>{
    const marker = document.createElement('span');
    marker.className = 'marker';
    marker.style.left = pct(x,W);
    marker.style.top = pct(y,H);
    marker.style.setProperty('--delay',(-i*0.43)+'s');
    marker.innerHTML = '<span class="spark"></span><span class="tag">'+label+'</span>';
    const target = document.createElement('button');
    target.id = 'item-'+id;
    target.dataset.action = id;
    target.className = 'target';
    target.setAttribute('aria-label',label);
    target.style.clipPath = polygon(hit||outline);
    const glow = document.createElement('span');
    glow.className = 'glow';
    glow.style.clipPath = polygon(outline);
    const wrap = document.createElement('div');
    wrap.className = 'object';
    wrap.append(target,glow,marker);
    $('#items').append(wrap);
    // The small sparkles are also touch targets, not just decorations.
    marker.onclick = () => target.click();
    target.onfocus = () => {
      if (target.matches(':focus-visible')) {
        const area = $('#viewport'), pos = marker.getBoundingClientRect().x;
        if (pos < 65 || pos > area.clientWidth-65) area.scrollLeft += pos-area.clientWidth/2;
      }
    };
  });
}

// Weather is rendered only in the panes, behind the cat, computer and lamp.
function createWeather() {
  const ctx = $('#weather').getContext('2d');
  const panes = new Path2D('M500 103H826V398H756V403H576L566 374L545 367L529 372L525 394L504 403H487L480 255L493 176Z M847 103H1164L1170 190L1190 248L1181 402H1172L1164 377L1148 360L1126 352L1099 354L1084 359L1077 353L1066 364L1053 364L1037 357L1039 377L1032 390L1038 402H914V398H847Z');
  ctx.translate(-476,-95);
  ctx.clip(panes);
  const drops = Array.from({length:195},()=>({
    x:Math.random()*760, y:Math.random()*350, d:0.4+Math.random()*0.6,
    phase:Math.random()*Math.PI*2
  }));
  let kind, moving, day, frame, last = 0, t = 0;
  function draw(now) {
    if (moving && !document.hidden && kind!=='clear') frame=requestAnimationFrame(draw);
    const dt = Math.min(65,now-last);
    if (dt < 33) return;
    last=now;
    t+=dt/1000;
    ctx.clearRect(476,95,720,330);
    if (kind==='clear') return;
    const snow = kind==='snow';
    ctx.fillStyle = snow ? (day?'#8ca3bf4d':'#9fc2fa19') : (day?'#1d34755c':'#0d155345');
    ctx.fillRect(476,95,720,330);
    ctx.fillStyle = snow?'#fffaff':'#bedeff';
    for (const p of drops) {
      const y = 78+(p.y+t*p.d*(snow?51:650))%350;
      const x = 465+(p.x+(snow?15*Math.sin(t+p.phase)+t*10:-y*0.17)+760)%760;
      ctx.globalAlpha=snow?p.d:p.d*0.76;
      if (snow) {
        const size = Math.round(p.d*5);
        ctx.fillRect(Math.floor(x),Math.floor(y),size,size);
      } else {
        for(let i=0;i<Math.round(p.d*3);i++) ctx.fillRect(Math.floor(x)-i,Math.floor(y)+i*6,2,6);
      }
    }
    ctx.globalAlpha=1;
  }
  function restart() {
    cancelAnimationFrame(frame);
    last=-100;
    draw(performance.now());
  }
  document.addEventListener('visibilitychange', restart);
  return (weather,isDay,animate)=>{
    kind=weather;
    day=isDay;
    moving=animate;
    restart();
  };
}

function addEffects() {
  const effects = $('#effects');
  const lights = [[513,84],[566,98],[616,67],[697,112],[780,101],[875,88],[921,106],[1019,93],[1087,80],[1128,71],[1089,131]];
  lights.forEach(([x,y],i)=>{
    const el = document.createElement('i');
    el.style.left = pct(x,W);
    el.style.top = pct(y,H);
    el.style.animationDelay = -i*0.73+'s';
    effects.append(el);
  });
  const sleep = document.createElement('span');
  sleep.className='sleep';
  sleep.textContent='z';
  effects.append(sleep);
}
