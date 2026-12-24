// Trace objects in a 2048 × 1152 reference frame of the 16:9 wallpaper.
const W=2048, H=1152;
const $=selector=>document.querySelector(selector);
// Follow the outermost silhouettes in all three exposures, including the
// lamp shade, sculpture, computer, chair, and fan in front of the bottom row.
const windowOutline='820,264 1266,264 1266,495 1250,478 1237,471 1221,476 1208,493 1199,513 1194,541 1101,541 1101,480 1046,480 1046,472 971,472 971,480 959,480 959,547 901,547 901,576 879,576 879,545 891,515 892,507 922,521 922,502 896,487 877,490 864,478 851,481 820,477';
const objects = [
  {id:'window', label:'切换天气', outline:windowOutline},
  {id:'light',label:'切换昼夜',
    outline:'738,633 753,631 754,518 758,501 764,490 775,484 794,482 793,462 816,461 819,491 832,502 839,532 781,536 781,509 792,496 794,486 778,487 768,492 762,504 761,520 762,631 787,631 801,635 801,643 738,643',
    hit:'722,632 742,571 742,489 771,458 818,451 848,514 844,545 778,557 811,641 751,652'},
  {id:'blog',label:'博客随笔',
    outline:'904,551 960,551 960,611 919,610 917,603 903,601',
    more:[
      '999,1152 1009,1138 1005,1132 1019,1125 1007,1119 1027,1115 1014,1108 1028,1104 1019,1096 1026,1087 1103,1099 1120,1088 1151,1082 1195,1089 1252,1117 1245,1123 1270,1143 1237,1152',
      '802,640 853,638 880,641 879,646 808,647'
    ]},
  {id:'code',label:'编程项目',
    outline:'962,489 965,483 1093,483 1098,487 1098,545 1077,545 1067,550 1061,562 1053,603 1055,642 949,643 949,631 961,631 961,604 967,601 962,596'},
  {id:'cat',label:'摸摸猫',
    outline:'643,927 646,925 655,925 663,922 669,917 674,913 681,911 688,908 696,902 704,896 707,897 704,906 718,904 727,901 736,900 748,902 755,901 763,897 778,894 786,893 796,895 805,898 813,904 821,911 827,918 832,927 836,938 837,949 834,955 828,959 817,960 800,962 794,964 788,963 770,963 764,961 740,961 715,964 692,965 667,965 664,962 664,957 659,953 657,947 655,941 651,936 644,930'},
  {id:'books',label:'阅读记录',
    outline:'1395,675 1485,675 1485,711 1496,713 1495,718 1607,718 1606,725 1600,725 1601,739 1594,739 1596,772 1499,772 1498,746 1489,747 1489,773 1430,776 1394,772',
    more:[
      '1532,540 1628,540 1628,562 1642,565 1628,618 1613,639 1589,640 1588,625 1520,625 1520,596 1514,594 1514,556 1532,556',
      '1401,896 1413,877 1413,854 1480,854 1480,883 1491,883 1490,898 1401,898',
      '951,797 1053,797 1056,832 1047,846 954,846',
      '1088,814 1148,814 1147,861 1087,854',
      '1152,787 1230,787 1232,895 1217,896 1153,872',
      '196,536 250,536 250,589 201,589',
      '272,536 298,536 306,567 306,588 272,588',
      '1876,244 1976,243 1980,342 1878,347'
    ]},
  {id:'games',label:'游戏收藏',
    outline:'1501,924 1557,930 1560,961 1579,965 1580,982 1549,1012 1466,1000 1467,982 1499,964',
    more:[
      '1498,835 1581,832 1656,843 1655,957 1579,964 1562,960 1561,931 1497,921',
      '1382,994 1412,994 1418,1016 1386,1020',
      '1453,1025 1474,1015 1537,1036 1533,1048 1507,1051 1453,1032',
      '1557,1020 1579,1013 1634,1024 1636,1049 1591,1051',
      '432,1077 449,1054 487,1051 489,1024 503,1024 504,1052 587,1052 605,1094 601,1121 436,1126',
      '591,1032 610,1026 656,1029 669,1036 656,1054 631,1057 620,1047 594,1045',
      '672,1107 684,1091 711,1084 753,1078 776,1089 772,1105 704,1109 687,1114'
    ]},
  {id:'tv',label:'电视换台',
    outline:'1691,484 1871,484 1871,640 1746,641 1772,546 1784,532 1798,484 1780,484 1732,640 1694,640',
    hit:'1691,484 1871,484 1871,640 1691,640'},
  {id:'music',label:'音乐空间',
    outline:'1788,473 1802,472 1796,493 1782,534 1768,548 1714,738 1721,754 1729,750 1736,760 1730,782 1720,805 1719,843 1710,890 1696,911 1677,920 1665,917 1656,904 1654,882 1662,849 1678,799 1693,733 1701,713 1710,714 1756,545 1759,520 1772,498',
    hit:'1783,464 1810,469 1783,535 1771,550 1725,737 1741,750 1740,800 1723,882 1703,919 1664,929 1650,907 1651,846 1686,722 1700,705 1756,544 1770,502'}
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
      setShape(glow,path);
      group.append(region,glow);
    }
    $('#items').append(group);
  }
}

// Build each flake once. Only nearby crystals resolve into distinct branches.
function makeFlake(depth) {
  const shape=new Path2D();
  const crystal=depth>.73 && Math.random()<.68;
  const radius=.55+4.55*depth**3;
  if (crystal) {
    const fork=.42+Math.random()*.26;
    for (let i=0;i<6;i++) {
      const a=i*Math.PI/3, x=Math.cos(a), y=Math.sin(a);
      const length=.86+.14*Math.random();
      shape.moveTo(0,0);
      shape.lineTo(x*length,y*length);
      for (const side of [-1,1]) {
        const b=a+side*Math.PI/3;
        shape.moveTo(x*fork,y*fork);
        shape.lineTo(x*fork+.31*Math.cos(b),y*fork+.31*Math.sin(b));
      }
    }
  } else {
    // Uneven aggregates and thin, tumbling plates seen at an angle.
    const vertices=5+Math.floor(Math.random()*6);
    for (let i=0;i<vertices;i++) {
      const a=i*Math.PI*2/vertices;
      const r=.46+.54*Math.random();
      shape.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
    shape.closePath();
  }
  return {shape,crystal,radius,spin:(Math.random()-.5)*2.2};
}

function drawFlake(ctx,p,x,y,t) {
  const {shape,crystal,radius,spin}=p.flake;
  const tilt=.36+.64*Math.abs(Math.cos(t*spin+p.phase));
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(p.phase+t*spin);
  ctx.scale(radius,radius*tilt);
  if (crystal) {
    ctx.lineWidth=.23;
    ctx.lineCap='round';
    ctx.stroke(shape);
  } else {
    ctx.fill(shape);
  }
  ctx.restore();
}

// Clip whole flakes, including their tips, to the visible glass at 2× resolution.
function createWeather() {
  const canvas=$('#weather');
  const x0=820, y0=264, width=446, height=330;
  canvas.width=width*2;
  canvas.height=height*2;
  Object.assign(canvas.style,{
    left:x0/W*100+'%',top:y0/H*100+'%',width:width/W*100+'%',height:height/H*100+'%'
  });
  const ctx=canvas.getContext('2d');
  ctx.setTransform(2,0,0,2,-2*x0,-2*y0);
  const panes=new Path2D();
  for (const [x,w] of [[825,97],[933,86],[1068,98],[1177,86]]) {
    for (const [y,h] of [[266,114],[392,69],[474,119]]) panes.rect(x,y,w,h);
  }
  const glass=new Path2D('M'+windowOutline+'Z M997 393L1046 396V409L997 406Z');
  const spanX=width+40, spanY=height+40;
  const particles=Array.from({length:190},()=>{
    const d=.28+Math.random()*.72;
    return {d,x:Math.random()*spanX,y:Math.random()*spanY,
      phase:Math.random()*Math.PI*2,flake:makeFlake(d)};
  }).sort((a,b)=>a.d-b.d);
  let kind,moving,day,frame,last=0,t=0;
  function draw(now) {
    if (moving && !document.hidden && kind!=='clear') frame=requestAnimationFrame(draw);
    const dt=now-last;
    if (dt<32) return;
    last=now;
    t+=Math.min(dt,65)/1000;
    ctx.clearRect(x0,y0,width,height);
    if (kind==='clear') return;
    ctx.save();
    ctx.clip(panes);
    ctx.clip(glass,'evenodd');
    const snow=kind==='snow';
    if (snow && !day) {
      ctx.fillStyle='#709bc62b';
      ctx.fillRect(x0,y0,width,height);
    }
    if (snow) ctx.fillStyle=ctx.strokeStyle='#f3faff';
    const opacity = snow ? .94 : day ? .64 : .46;
    for (const p of particles) {
      const speed=snow?36*p.d:240+330*p.d;
      const y=y0-20+(p.y+t*speed)%spanY;
      const drift=snow?(6+11*p.d)*Math.sin(t*.68+p.phase)+t*8*p.d:-y*.09;
      const x=x0-20+(p.x+drift+spanX)%spanX;
      ctx.globalAlpha=p.d*opacity;
      if (snow) {
        drawFlake(ctx,p,x,y,t);
      } else {
        const len=18*p.d;
        const stroke=ctx.createLinearGradient(x,y-len,x,y);
        stroke.addColorStop(0,'#cde7ff00');
        stroke.addColorStop(1,'#eaf6ff');
        ctx.strokeStyle=stroke;
        ctx.lineWidth=.9;
        ctx.beginPath();
        ctx.moveTo(x+len*.09,y-len);
        ctx.lineTo(x,y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  function restart() {
    cancelAnimationFrame(frame);
    last=-100;
    draw(performance.now());
  }
  document.addEventListener('visibilitychange',restart);
  return (weather,isDay,animate)=>{
    canvas.hidden=weather==='clear';
    kind=weather;
    day=isDay;
    moving=animate;
    restart();
  };
}
