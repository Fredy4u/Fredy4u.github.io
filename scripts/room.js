// Coordinates in the supplied 1672 × 941 artwork. Some objects have several
// independent handles (the two shelves, and the TV / console / controllers).
const W=1672, H=941;
const $=selector=>document.querySelector(selector);
const objects = [
  {id:'window', label:'切换天气', outline:'620,186 1068,186 1068,442 1016,453 975,462 981,476 915,476 913,400 750,398 745,476 621,476'},
  {id:'light',label:'切换昼夜',outline:'405,559 418,552 435,551 411,439 407,434 414,426 423,427 458,397 466,389 489,386 486,362 510,360 521,391 542,403 557,433 537,441 484,451 480,425 492,402 484,394 469,403 424,439 451,538 446,552 478,554 485,567 404,571',
    hit:'398,423 470,356 521,351 569,428 555,460 442,465 487,570 397,577'},
  {id:'blog',label:'博客随笔',outline:'515,552 563,543 585,544 593,550 610,546 651,550 681,579 534,582',
    hit:'498,532 654,529 688,590 512,600'},
  {id:'code',label:'编程项目',outline:'749,400 910,399 915,526 895,531 918,537 918,554 903,581 744,581 741,536 773,533 748,529 745,518'},
  {id:'cat',label:'摸摸猫',outline:'961,497 965,485 983,482 974,460 992,462 1011,454 1019,446 1025,451 1054,441 1089,445 1109,457 1120,479 1114,497 1105,502 961,501',
    hit:'952,469 971,449 1055,427 1103,438 1129,484 1120,510 951,510'},
  {id:'books',label:'阅读记录',outline:'403,623 638,620 638,705 403,705',
    more:['1093,613 1238,606 1234,694 1093,694','1107,725 1196,725 1203,785 1107,785','1590,190 1671,179 1671,286 1588,292']},
  {id:'music',label:'音乐空间',outline:'1350,427 1364,423 1370,433 1359,446 1354,477 1335,491 1303,661 1319,665 1334,642 1341,648 1335,670 1318,700 1331,753 1325,785 1311,799 1265,802 1222,791 1208,771 1212,729 1241,683 1242,623 1262,606 1267,612 1264,636 1278,646 1321,489 1318,477',
    hit:'1340,412 1384,418 1346,527 1320,625 1355,642 1340,806 1209,808 1205,721 1241,607 1268,588 1302,475'},
  {id:'games',label:'游戏收藏',outline:'1409,477 1594,475 1620,521 1616,580 1589,588 1578,631 1408,620',
    more:['1398,699 1436,689 1437,672 1495,679 1496,690 1536,701 1534,746 1399,731','1328,800 1407,802 1419,823 1499,825 1505,865 1415,857 1412,841 1329,841']},
  {id:'letter',label:'圣诞来信',outline:'1175,331 1263,526 1223,526 1209,573 1142,573 1130,531 1090,529'}
];

// Size each button to its own bounds so keyboard focus scrolls to the object.
function setShape(element, path) {
  const points=path.split(' ').map(pair=>pair.split(',').map(Number));
  const xs=points.map(([x])=>x), ys=points.map(([,y])=>y);
  const x0=Math.min(...xs), y0=Math.min(...ys);
  const width=Math.max(...xs)-x0, height=Math.max(...ys)-y0;
  element.style.left=x0/W*100+'%';
  element.style.top=y0/H*100+'%';
  element.style.width=width/W*100+'%';
  element.style.height=height/H*100+'%';
  const coords=points.map(([x,y])=>(x-x0)/width*100+'% '+(y-y0)/height*100+'%');
  element.style.clipPath='polygon('+coords.join(',')+')';
}

function buildRoom() {
  for (const {id,label,outline,hit,more=[]} of objects) {
    const group=document.createElement('div');
    group.id='item-'+id;
    for (const [i,path] of [outline,...more].entries()) {
      const region=document.createElement('button');
      region.className='target';
      region.dataset.action=id;
      region.setAttribute('aria-label',label);
      // Shelves and controllers share one keyboard stop per destination.
      if (i>0) region.tabIndex=-1;
      setShape(region,i===0 && hit ? hit : path);
      const glow=document.createElement('span');
      glow.className='glow';
      const coords=path.split(' ').map(pair=>{
        const [x,y]=pair.split(',');
        return (x/W*100)+'% '+(y/H*100)+'%';
      });
      glow.style.clipPath='polygon('+coords.join(',')+')';
      group.append(region,glow);
    }
    $('#items').append(group);
  }
}

// Only glass receives precipitation. Draw in image coordinates at 2× resolution.
function createWeather() {
  const ctx=$('#weather').getContext('2d');
  ctx.setTransform(2,0,0,2,-1240,-372);
  const panes=new Path2D();
  for (const [x,w] of [[623,96],[727,99],[867,97],[972,94]]) {
    for (const [y,h] of [[189,77],[275,79],[364,110]]) panes.rect(x,y,w,h);
  }
  ctx.clip(panes);
  ctx.clip(new Path2D('M620 186H1070V440L1044 443L1023 450L1018 444L1008 452L991 460L972 458L977 475H917V401H912V397H749V405L744 476H620Z M810 324H834V334H810Z'),'evenodd');
  const particles=Array.from({length:190},()=>({
    x:Math.random()*490,y:Math.random()*330,d:0.28+Math.random()*.72,
    phase:Math.random()*Math.PI*2
  }));
  let kind,moving,day,frame,last=0,t=0;
  function draw(now) {
    if (moving && !document.hidden && kind!=='clear') frame=requestAnimationFrame(draw);
    const dt=now-last;
    if (dt<32) return;
    last=now;
    t+=Math.min(dt,65)/1000;
    ctx.clearRect(620,186,450,290);
    if (kind==='clear') return;
    const snow=kind==='snow';
    if (day || snow) {
      ctx.fillStyle=day?(snow?'#5a7b9c4a':'#34445a80'):'#709bc62b';
      ctx.fillRect(620,186,450,290);
    }
    for (const p of particles) {
      const sliding=!snow && p.d>.77;
      const speed=snow?36:sliding?42:570;
      const y=165+(p.y+t*speed*p.d)%330;
      const drift=snow?12*Math.sin(t+p.phase)+t*9:sliding?0.8*Math.sin(y/9+p.phase):-y*.09;
      const x=600+(p.x+drift+490)%490;
      ctx.globalAlpha=p.d*(snow?.94:sliding?.69:.46);
      if (snow) {
        ctx.fillStyle='#f3faff';
        ctx.beginPath();
        ctx.arc(x,y,p.d*1.95,0,Math.PI*2);
        ctx.fill();
      } else {
        const len=(sliding?10:24)*p.d;
        const stroke=ctx.createLinearGradient(x,y-len,x,y);
        stroke.addColorStop(0,'#cde7ff00');
        stroke.addColorStop(1,'#eaf6ff');
        ctx.strokeStyle=stroke;
        ctx.lineWidth=sliding?1.1:.95;
        ctx.beginPath();
        ctx.moveTo(x+(sliding?0:len*.09),y-len);
        ctx.lineTo(x,y);
        ctx.stroke();
        if (sliding) {
          ctx.fillStyle='#fbffff';
          ctx.beginPath();
          ctx.ellipse(x,y,.9,1.35,0,0,Math.PI*2);
          ctx.fill();
        }
      }
    }
    ctx.globalAlpha=1;
  }
  function restart() {
    cancelAnimationFrame(frame);
    last=-100;
    draw(performance.now());
  }
  document.addEventListener('visibilitychange',restart);
  return (weather,isDay,animate)=>{
    kind=weather;
    day=isDay;
    moving=animate;
    restart();
  };
}
