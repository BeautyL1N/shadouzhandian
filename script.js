'use strict';

// 小岛采用固定种子和等角投影。同色面合为一条 SVG 路径，缩放时仍保持清晰。
function paintIsland() {
  const svg = document.getElementById('land');
  let seed = 264;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pick = list => list[Math.floor(rand() * list.length)];
  const colors = s => s.split(' ').map(c => '#' + c);
  const num = n => +n.toFixed(2);
  let out = `<defs>
    <radialGradient id="ember"><stop stop-color="#ffad4c" stop-opacity=".86"/>
      <stop offset=".32" stop-color="#ff4f26" stop-opacity=".42"/>
      <stop offset="1" stop-color="#ff252d" stop-opacity="0"/></radialGradient>
    <radialGradient id="aura"><stop stop-color="#dcceff" stop-opacity=".24"/>
      <stop offset="1" stop-color="#be91ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="pool"><stop stop-color="#ee5a1b" stop-opacity=".68"/>
      <stop offset="1" stop-color="#ff430a" stop-opacity="0"/></radialGradient>
  </defs>`;
  function path(d, c, extra = '') { out += `<path d="${d}" fill="${c}" ${extra}/>`; }
  function rect(x, y, w, h, c) { path(`M${num(x)} ${num(y)}h${w}v${h}h-${w}Z`, c); }
  function glow(x, y, r, name, ry = r) {
    out += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="url(#${name})"/>`;
  }
  const group = (x, y, scale = 1, opacity = 1) => {
    out += `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">`;
  };
  const end = () => { out += '</g>'; };
  // 星光、像素云与弦月
  for (let i=0; i<74; i++) {
    const size = pick([1.5,2,2,3]);
    rect(28+rand()*580,24+rand()*442,size,size,pick(['#c5c6ff85','#a1eecb80','#fff6c780']));
  }
  for (const [x,y,s,c] of [[92,187,1.15,'#cbffac'],[198,79,.85,'#b4a4f4'],[384,50,.65,'#fff6d0'],
    [479,154,.78,'#ffdc8c'],[580,300,1.1,'#c7b4ff'],[132,451,.64,'#aaffce'],[475,468,.78,'#ffe7ae']]) {
    group(x,y,s); path('M-2-10H2V-3H5V-2H10V2H3V5H2V10H-2V3H-5V2H-10V-2H-3V-5H-2Z',c);end();
  }
  glow(515,82,86,'aura');
  group(487,53,4);
  path('M5 0H10V1H7V3H6V8H7V10H9V11H14V10H15V12H14V13H13V14H11V15H5V14H3V13H2V12H1V10H0V5H1V3H2V2H3V1H5Z','#ffebae');
  path('M1 8H2V10H3V11H4V12H6V13H10V12H13V11H14V10H15V12H14V13H13V14H11V15H5V14H3V13H2V12H1V10H0V8Z','#efbd77');
  path('M4 2H6V3H4ZM2 4H4V6H2ZM1 6H2V8H1Z','#fffce1');end();
  for (const [x,y,s] of [[35,123,.88],[483,120,1],[137,188,.54],[387,91,.52]]) {
    group(x,y,s,.52);
    path('M0 18H17V10H41V0H79V6H98V16H122V24H0Z','#484361');
    path('M0 21H122V24H145V29H19V25H0ZM50 33H100V36H50Z','#292d43');
    path('M41 0H79V3H41ZM17 10H41V13H17ZM98 16H122V19H98Z','#716786');end();
  }
  // 每个体素的三个平行四边形面
  function plane(n, point, tile) {
    const paths = new Map();
    const d = p => p.map(v=>num(v)).join(' ');
    for (let i=0;i<n;i++) for (let j=0;j<n;j++) {
      const color=tile(i,j);
      const shape='M'+d(point(i,j))+'L'+d(point(i+1,j))+' '+d(point(i+1,j+1))+' '+d(point(i,j+1))+'Z';
      paths.set(color,(paths.get(color)||'')+shape);
    }
    for (const [c,shapes] of paths) path(shapes,c,`stroke="${c}" stroke-width=".85" stroke-linejoin="round"`);
  }
  function cube(x,y,n,a,b,h,top,front,side) {
    group(x,y);
    plane(n,(i,j)=>[a*i+b*j, a*i*.443-b*j*.46],top);
    plane(n,(i,j)=>[a*i, a*i*.443+h*j],front);
    plane(n,(i,j)=>[a*n+b*i, a*n*.443-b*i*.46+h*j],side);
    end();
  }
  const greens=colors('70c347 64b346 7fc94f 91d354 7fc94b 5ba83b 95dd58 77bb42');
  const lawn=colors('94dd56 a3eb62 77c548 69b33e 579439 477732 386434');
  const shade=colors('579a38 46843a 3b7636 34642d 255333 204837 183732');
  const soil=colors('b47a4e 9d6542 955538 834831 733e2b 643625 543027 43292a 35262b');
  const dark=colors('81462e 713b2d 64302a 532928 492529 3f252a 332028 2c1e27 241d28');
  function turf(n,shadow) {
    const grass=shadow?shade:lawn, earth=shadow?dark:soil;
    const edge=Array.from({length:n},()=> n>8?pick([2,2,3,3,3,4,5]):pick([1,1,2]));
    return (i,j)=>{
      if (j<edge[i]) {
        if (!j) return grass[pick([0,1,2,2])];
        return grass[Math.min(6,j+pick([0,0,1,2]))];
      }
      if(j===edge[i]) return earth[pick([4,5,6])];
      if(n>8 && j>10 && rand()<.24) return pick(colors(shadow?'39313d 262530 302936':'64505a 59464b 4d4048'));
      return earth[Math.min(8,Math.floor(4*j/n)+pick([0,0,1,1,2,3,4,5]))];
    };
  }
  function grassBlock(x,y,n,a,b,h) {
    cube(x,y,n,a,b,h,(i,j)=>i===0||!j?pick(lawn.slice(0,3)):pick(greens),turf(n,false),turf(n,true));
  }
  const flat = c => ()=>c;
  const rock=(x,y,s)=>cube(x,y,1,s,s*.78,s*.9,flat('#756070'),flat('#57404a'),flat('#302635'));
  rock(94,377,9);rock(152,468,14);rock(417,517,10);rock(565,370,6);
  grassBlock(44,284,6,5.7,4.5,5.8);
  grassBlock(524,199,7,6.7,5.3,6.7);
  grassBlock(534,410,6,5.4,4.3,5.2);
  // 主岛的落差边缘与草皮
  grassBlock(128,264,16,13.5,10.8,10.4);
  const ground=(i,j)=>[128+13.5*i+10.8*j,264+5.9805*i-4.968*j];
  function topPath(coords,fill) {
    path('M'+coords.map(([i,j])=>ground(i,j).map(num).join(' ')).join('L')+'Z',fill);
  }
  topPath([[0,4],[6,4],[6,3],[10,3],[10,5],[11,5],[11,13],[0,13]],'#213d30a8');
  topPath([[1,5],[10.8,5],[10.8,14],[1,14]],'#16283285');
  topPath([[12,9],[14,9],[14,12],[12,12]],'#452c2a85');
  function vine(x,y,len,s,flip) {
    group(x,y,s);const a=flip?shade:lawn;
    for(let t=0;t<len;t++){
      const dx=pick([-1,0,0,1])*3;
      rect(dx,t*9,7,10,a[5]);
      if(t%2===0) rect(dx-7,t*9,10,8,a[pick([2,3,4])]);
      else rect(dx+4,t*9-3,9,9,a[pick([2,3,4])]);
    }end();
  }
  vine(154,293,6,1);vine(170,305,3,1);vine(306,366,4,1);
  vine(475,328,7,.98,true);vine(458,336,5,.96,true);vine(492,316,4,.8,true);
  function sprig(i,j,s=1) {
    group(...ground(i,j),s);
    path('M-12-18H-7V-13H-4V-27H1V-9H4V-18H8V-22H12V-14H9V-4H5V0H-5V-5H-9V-12H-12Z','#38692e');
    path('M-12-18H-7V-12H-12ZM-4-27H1V-14H-4ZM4-18H8V-8H4ZM8-22H12V-16H8Z','#b1ef5b');end();
  }
  function flower(i,j,scale,c) {
    group(...ground(i,j),scale);
    path('M-2 0V-9H-8V-13H-12V-18H-7V-14H-2V-26H2V-12H7V-16H11V-10H7V-6H2V0Z','#316636');
    path('M-4-40H5V-35H12V-26H6V-21H-5V-26H-11V-35H-4Z',c);
    rect(-4,-34,9,8,'#ffc742');rect(-4,-40,8,4,'#fff7d9');end();
  }
  [[.5,3,1.26],[1,7,1],[1.8,6,.9],[8,15,1],[10,15,1.3],[12,14,.9],[14,14,1.1],[15,14,.8]].forEach(a=>sprig(...a));
  flower(1,3.8,1.1,'#ff4646');flower(2.4,2.3,.82,'#fff8e3');
  // 方块头像：顶面亮、受光面鲜绿，背面反射冷光
  const light=colors('96ed60 79d553 a5ef77 67c957 83e95d 91e35a 72d14d');
  const face=colors('57b83f 51a938 68ca49 459839 78d553 5eb941 409134 58ba47');
  const side=colors('237037 1e6032 267638 378837 296b30 337a34 418e3a');
  const mask=['........','........','.##..##.','.##..##.','...##...','..####..','..####..','..#..#..'];
  cube(205,140,8,14.2,11.3,14.2,
    (i,j)=>!i||!j?pick(light.slice(0,3)):pick(light),
    (i,j)=>mask[j][i]==='#'?pick(['#10191b','#0e1719','#121e1a']):pick(face),
    (i,j)=>j===7?pick(side.slice(0,3)):pick(side));
  // 红石线与火把
  function trace(i,j,w,d,c) {topPath([[i,j],[i+w,j],[i+w,j+d],[i,j+d]],c);}
  for (const [i,j,w,d] of [[12.7,5,.93,5.8],[9.2,4.65,4.45,1.05],[9.2,1.35,1.15,3.6],[6.2,1.35,3.5,1.1]]) {
    trace(i,j,w,d,'#852326');trace(i+.16,j+.18,w-.34,d-.36,'#ff3e27');
  }
  for(const [i,j] of [[12.4,4.5],[8.9,1.15],[5.7,1.2]]) {
    trace(i,j,1.5,1.5,'#b82f1c'); trace(i+.24,j+.32,.98,.85,'#ff6841');
  }
  const [tx,ty]=ground(13.2,10.6);
  glow(tx,ty,79,'pool',31);
  group(tx,ty);
  path('M-11-83H10V-2L1 3-11-2Z','#653325');
  path('M-11-83H1V-8H-11Z','#d68a41');
  path('M-11-77H1V-56H-11ZM-11-34H-4V-22H-11Z','#ffca60');
  path('M1-77H10V-57H1ZM1-44H6V-32H1Z','#aa4a26');
  glow(0,-99,99,'ember');
  path('M-11-130H11V-118H23V-84H12V-76H-12V-84H-23V-118H-11Z','#ed1926');
  path('M-12-123H10V-111H17V-89H-16V-112H-12Z','#ff6730');
  path('M-7-118H5V-108H10V-94H-11V-108H-7Z','#ffcf52');
  rect(-7,-108,12,12,'#fff6b2');rect(-19,-115,8,12,'#ffab37');
  for (const [x,y,r] of [[-4,-153,7],[16,-141,6],[-23,-129,4],[28,-115,6],[-22,-167,5],[33,-142,4]]) rect(x,y,r,r,pick(['#ff6655','#ff5132','#ffad57']));
  end();
  [[2.2,1.1,.83],[4,2,.8],[5.4,3.2,.59],[14,3,1.0],[13.2,1,.73],[11.3,1.5,.55],[15,7,1.2],[15,11,.8]].forEach(a=>sprig(...a));
  flower(12.6,2,.9,'#fffdf1');flower(14.7,5,1,'#ff5247');
  svg.innerHTML=out;
}

// 远景分层，山脊和树冠按像素阶梯绘制
function paintForest() {
  const ns='http://www.w3.org/2000/svg';
  const sky=document.createElementNS(ns,'svg');
  sky.setAttribute('class','forest');
  sky.setAttribute('viewBox','0 0 420 136');
  sky.setAttribute('preserveAspectRatio','none');
  sky.setAttribute('aria-hidden','true');
  for(let k=0;k<3;k++) {
    const line=document.createElementNS(ns,'path');
    let d='M0 136';
    for(let i=0;i<420;i+=2) {
      const z=12*Math.sin(i/37+k)+6*Math.sin(i/16+k*3)+3*Math.sin(i/6);
      let y=Math.round(61+k*25+z+Math.cos(i*3)/2);
      d+='V'+y+'h2';
    }
    d+='V136Z';
    for(let i=0;i<420;i+=k*4+6) {
      const h=Math.floor((1.7+Math.sin(i*55))*(k+1)*1.6);
      const y=Math.round(61+k*25+12*Math.sin(i/37+k)+6*Math.sin(i/16+k*3)+3*Math.sin(i/6))+5;
      d+='M'+i+' '+y+'h-1v-'+h+'h-3v-3h2v-3h-1v-2h2v-'+h+'h2v'+h+'h2v2h-1v3h2v3h-3v'+h+'Z';
    }
    line.setAttribute('d',d);
    line.setAttribute('fill',['#26243f','#181d30','#0d121b'][k]);
    sky.append(line);
  }
  document.querySelector('.hero').prepend(sky);
}

// 像素图标的每个字符对应一个色块。句点留空。
const sprites = {
  sword:['#10465a #1b9caa #50e6d7 #b5fff6 #965327 #e4ac52 #ffdd7d',[
    '............111','...........1341','..........13431','.........134321','........134321.',
    '.......134321..','..1...134321...','.131.134321....','..13134321.....','...131321......',
    '....1711.......','...561331......','..561..131.....','.561....1......','171............']],
  dust:['#7f152e #b22131 #e03335 #ff5252 #ff8a78 #ffe199',[
    '.......22......','......2442.....','.....245432....','.....253332....','....24544331...',
    '...244333221...','...2533244332..','..245332355431.','.2443242333331.','24533233331112.',
    '2332222111..231','.11111..24...1.','..23....11.....','.11............']],
  house:['#7e4230 #ba6031 #e58a3d #ffbf58 #ffe8a1 #84462b #96ddff #518999',[
    '.......3...22..','......343..12..','.....34543.12..','....345554332..','...345444543...',
    '..34541114543..','.3454333334543.','345431777134543','22.431888134.22','...433333334...',
    '...454116454...','...454126454...','...444126444...','..11111211111..']],
  mic:['#624392 #8767c7 #b59afa #d9c3ff #faeaff',[
    '.....33333.....','....3454443....','....3533332....','....3432222....','....3433332....',
    '.33.3432222.33.','.33.3433332.33.','.33.2333321.33.','.33..22221..33.','..33.......33..',
    '...333333333...','......33.......','......33.......','....3333333....']],
  note:['#236268 #26a498 #47d7b6 #67f1d0 #c3ffeb',[
    '...........444.','.......4444554.','...44445544334.','...45543333324.','...43332222.24.',
    '...432......24.','...432......24.','...432....4434.','...432...45533.','...432..453332.',
    '.44432..433321.','455432...2221..','433321.........','33221..........','.21............']]
};
function paintItems() {
  document.querySelectorAll('.sprite').forEach(el=>{
    const [palette,grid]=sprites[el.dataset.item], ink=palette.split(' ');
    el.setAttribute('viewBox','0 0 15 15');
    el.innerHTML=ink.map((c,i)=>{
      let d='';
      grid.forEach((row,y)=>[...row].forEach((pixel,x)=>{
        if(+pixel===i+1) d+='M'+x+' '+y+'h1v1h-1Z';
      }));
      return `<path d="${d}" fill="${c}"/>`;
    }).join('');
  });
}

paintIsland();
paintForest();
paintItems();

const $ = selector => document.querySelector(selector);
const sections = [...document.querySelectorAll('main section')];
const links = [...document.querySelectorAll('#nav a')];
const menu = $('#menu'), nav = $('#nav'), header = $('header');
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'收起导航':'展开导航');
}
menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {toggleMenu(false);menu.focus();}
});
header.addEventListener('focusout',event=>{
  if(event.relatedTarget && !header.contains(event.relatedTarget)) toggleMenu(false);
});
matchMedia('(max-width: 860px)').addEventListener('change',()=>toggleMenu(false));

// 进度和导航共用一次滚动帧，页底较短的最后一节单独处理。
let frame = 0;
function track() {
  frame=0;
  const total=document.documentElement.scrollHeight-innerHeight;
  const ratio=total>0?Math.max(0,Math.min(1,scrollY/total)):0;
  const marker=header.offsetHeight+Math.min(130,innerHeight*.2);
  let active=-1;
  sections.forEach((s,i)=>{ if(s.getBoundingClientRect().top<=marker) active=i; });
  if(total>0 && scrollY>=total-2) {
    const join=sections.findIndex(s=>s.id==='join');
    active=location.hash==='#join' && sections[join].getBoundingClientRect().top>=header.offsetHeight-2
      ? join : sections.length-1;
  }
  $('#progress').style.transform='scaleX('+ratio+')';
  links.forEach((el,i)=>{
    if(i===active) el.setAttribute('aria-current','location');
    else el.removeAttribute('aria-current');
  });
}
function schedule(){if(!frame) frame=requestAnimationFrame(track);}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
window.addEventListener('pageshow',schedule);
window.addEventListener('hashchange',schedule);
track();

const still=matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !still.matches) {
  const io=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) {
        entry.target.classList.add('entered');
        io.unobserve(entry.target);
      }
    });
  },{threshold:.035});
  sections.forEach(section=>{
    section.querySelectorAll('h2,.group h3,.card,.address,li,.hint').forEach((el,i)=>{
      const delay=el.closest('.mod-list') ? [...el.parentElement.children].indexOf(el)
        + [...el.parentElement.parentElement.children].indexOf(el.parentElement) : i%6;
      el.style.setProperty('--delay',delay*62+'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  });
}
document.querySelectorAll('.mod').forEach(card=>{
  card.addEventListener('pointermove',e=>{
    if(still.matches||e.pointerType==='touch') return;
    const box=card.getBoundingClientRect();
    card.style.setProperty('--x',(e.clientX-box.left)+'px');
    card.style.setProperty('--y',(e.clientY-box.top)+'px');
  });
});

const toast=$('#toast');
let toastTimer;
function notify(text) {
  clearTimeout(toastTimer);
  toast.textContent=text;
  toast.classList.add('show');
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}
async function copyAddress(code) {
  const value=code.textContent.trim();
  if(navigator.clipboard && window.isSecureContext) {
    try {await navigator.clipboard.writeText(value);return true;} catch { /* 尝试本地复制 */ }
  }
  // file:// 或受限浏览器下直接选中可见文本，失败时保留选区。
  const range=document.createRange();
  range.selectNodeContents(code);
  const selection=window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    if(document.execCommand('copy')) {selection.removeAllRanges();return true;}
  } catch { /* 保留选区供手动复制 */ }
  return false;
}
document.querySelectorAll('.copy').forEach(button=>{
  let timer;
  const label=button.querySelector('span');
  const idle=label.textContent;
  const address=button.closest('.address');
  const isQQ=address.classList.contains('qq-address');
  button.addEventListener('click',async()=>{
    const ok=await copyAddress(address.querySelector('code'));
    clearTimeout(timer);
    button.classList.toggle('copied',ok);
    label.textContent=ok?'已复制 ✓':idle;
    notify(ok?(isQQ?'QQ 群号已复制':'服务器地址已复制'):'已选中内容，请按 Ctrl / ⌘ + C 或长按复制');
    timer=setTimeout(()=>{button.classList.remove('copied');label.textContent=idle;},2100);
  });
});

// 常用指令：切换分类、复制单条指令
const cmdTabs=[...document.querySelectorAll('.cmd-tab')];
cmdTabs.forEach(tab=>{
  tab.addEventListener('click',()=>{
    cmdTabs.forEach(t=>{
      const on=t===tab;
      t.classList.toggle('is-active',on);
      t.setAttribute('aria-selected',String(on));
      document.getElementById(t.getAttribute('aria-controls')).hidden=!on;
    });
  });
});
document.querySelectorAll('.cmd-copy').forEach(button=>{
  let timer;
  button.addEventListener('click',async()=>{
    const code=button.parentElement.querySelector('code');
    const ok=await copyAddress(code);
    clearTimeout(timer);
    button.classList.toggle('copied',ok);
    button.textContent=ok?'已复制 ✓':'复制';
    notify(ok?'已复制：'+code.textContent.trim():'已选中指令，请按 Ctrl / ⌘ + C 或长按复制');
    timer=setTimeout(()=>{button.classList.remove('copied');button.textContent='复制';},2100);
  });
});
