/* image packs: map img/<game>/<file>.png to embedded data */
(function(){try{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');if(!d||!d.set)return;
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get(){return d.get.call(this)},set(v){const P=window.PACK;if(P){const m=String(v).match(/(?:^|\/)img\/(.+)$/);if(m){const o=[];for(const s of m[1].split('/')){if(s==='..')o.pop();else if(s&&s!=='.')o.push(s)}const k=o.join('/');if(P[k])return d.set.call(this,P[k])}}return d.set.call(this,v)}})}catch(e){}})();
// Pausa general: congela el reloj, los temporizadores y la animación de cualquier minijuego
(()=>{const oT=setTimeout.bind(window),oC=clearTimeout.bind(window),oI=setInterval.bind(window),oCI=clearInterval.bind(window),oR=requestAnimationFrame.bind(window),dn=Date.now.bind(Date),pn=performance.now.bind(performance);
  let paused=false,since=0,off=0,seq=1;const ids=new Map();
  window.__pz={get on(){return paused},set(v){if(v===paused)return;if(v){paused=true;since=dn()}else{off+=dn()-since;paused=false}}};
  const lag=()=>off+(paused?dn()-since:0);
  Date.now=()=>dn()-lag();performance.now=()=>pn()-lag();
  window.setTimeout=(fn,ms,...a)=>{const id=seq++;const run=()=>{if(paused){ids.set(id,oT(run,100))}else{ids.delete(id);typeof fn==='function'?fn(...a):0}};ids.set(id,oT(run,ms));return id};
  window.clearTimeout=id=>{if(ids.has(id)){oC(ids.get(id));ids.delete(id)}else oC(id)};
  window.setInterval=(fn,ms,...a)=>oI(()=>{if(!paused)fn(...a)},ms);window.clearInterval=id=>oCI(id);
  window.requestAnimationFrame=cb=>oR(function f(t){if(paused)oR(f);else cb(t)});
})();
// Utilidades compartidas por los minijuegos del Arcade del Valle
const G={
  ac:null,
  lang:(()=>{try{return localStorage.getItem('arcade-lang')==='en'?'en':'es'}catch(e){return 'es'}})(),
  t(es,en){return G.lang==='en'?en:es},
  get sound(){try{return localStorage.getItem('colibri-sound')!=='0'}catch(e){return true}},
  beep(f,d=.1,type='sine',v=.08){if(!G.sound)return;try{G.ac=G.ac||new (window.AudioContext||window.webkitAudioContext)();const a=G.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+d)}catch(e){}},
  best(k){try{return +localStorage.getItem(k)||0}catch(e){return 0}},
  save(k,v){try{localStorage.setItem(k,v)}catch(e){}},
  // Ajusta un canvas al escenario con alto lógico H; devuelve {W,k,H}
  fit(st,cv,H){const o={W:800,k:1,H};const rs=()=>{const r=st.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=Math.max(1,r.width*d);cv.height=Math.max(1,r.height*d);o.k=cv.height/H;o.W=cv.width/o.k};o.ro=new ResizeObserver(rs);o.ro.observe(st);rs();return o},
  // Diseño equipado de la tienda (índice 0 = clásico)
  skin(id){const L=(typeof SKINS!=='undefined'&&SKINS[id])||[{}];let i=0;try{i=(JSON.parse(localStorage.getItem('arcade-equip'))||{})[id]||0}catch(e){}return Object.assign({},L[0],L[i]||{})},
  mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'},
  // Accesorios para animales en canvas: hat (vueltiao), crown, bow en (x,y)=parte de arriba de la cabeza; glasses en (x,y)=entre los ojos; scarf en (x,y)=cuello. s = tamaño de la cabeza
  acc(c,k,x,y,s){if(!k)return;c.save();c.translate(x,y);
    if(k==='hat'){c.fillStyle='#f4ead0';c.beginPath();c.ellipse(0,0,s*1.25,s*.32,0,0,7);c.fill();c.strokeStyle='#1a1a1a';c.lineWidth=Math.max(1.5,s*.09);c.beginPath();c.ellipse(0,0,s*1.05,s*.24,0,0,7);c.stroke();c.fillStyle='#f4ead0';c.beginPath();c.moveTo(-s*.6,-s*.05);c.quadraticCurveTo(-s*.55,-s*.95,0,-s*.95);c.quadraticCurveTo(s*.55,-s*.95,s*.6,-s*.05);c.fill();c.fillStyle='#1a1a1a';c.fillRect(-s*.58,-s*.38,s*1.16,s*.16);c.fillRect(-s*.5,-s*.72,s*1,s*.12)}
    else if(k==='crown'){c.fillStyle='#ffd700';c.beginPath();c.moveTo(-s*.7,0);c.lineTo(-s*.75,-s*.8);c.lineTo(-s*.35,-s*.4);c.lineTo(0,-s*.95);c.lineTo(s*.35,-s*.4);c.lineTo(s*.75,-s*.8);c.lineTo(s*.7,0);c.closePath();c.fill();c.fillStyle='#ff3d7f';c.beginPath();c.arc(0,-s*.2,s*.13,0,7);c.fill()}
    else if(k==='bow'){c.fillStyle='#ff3d7f';c.beginPath();c.moveTo(0,0);c.lineTo(-s*.7,-s*.4);c.lineTo(-s*.7,s*.35);c.closePath();c.moveTo(0,0);c.lineTo(s*.7,-s*.4);c.lineTo(s*.7,s*.35);c.closePath();c.fill();c.fillStyle='#ff86ad';c.beginPath();c.arc(0,0,s*.2,0,7);c.fill()}
    else if(k==='glasses'){c.fillStyle='#111';c.strokeStyle='#111';c.lineWidth=Math.max(1.5,s*.1);c.beginPath();c.roundRect(-s*.85,-s*.25,s*.7,s*.5,s*.15);c.roundRect(s*.15,-s*.25,s*.7,s*.5,s*.15);c.fill();c.beginPath();c.moveTo(-s*.15,-s*.1);c.lineTo(s*.15,-s*.1);c.stroke();c.fillStyle='#ffffff66';c.fillRect(-s*.7,-s*.18,s*.15,s*.12);c.fillRect(s*.3,-s*.18,s*.15,s*.12)}
    else if(k==='scarf'){c.fillStyle='#e8423a';c.beginPath();c.roundRect(-s*.9,-s*.2,s*1.8,s*.42,s*.2);c.fill();c.beginPath();c.roundRect(-s*.75,0,s*.35,s*.9,s*.1);c.fill();c.fillStyle='#ffc23d';c.fillRect(-s*.75,s*.6,s*.35,s*.1);c.fillRect(-s*.5,-s*.2,s*.12,s*.42);c.fillRect(s*.2,-s*.2,s*.12,s*.42)}
    c.restore()},
  // Registra una partida para los logros y da monedas: s=puntaje (más es mejor), low=(menos es mejor), win=ganó, m=máximo especial
  report(id,d={}){let s={};try{s=JSON.parse(localStorage.getItem('arcade-stats'))||{}}catch(e){}
    const g=s[id]||(s[id]={p:0});g.p++;
    const newRec=(d.s>0&&d.s>(g.b||0))||(d.low>0&&(!g.l||d.low<g.l));
    const earn=10+(d.win?15:0)+(newRec?20:0);let coins=150;try{const v=localStorage.getItem('arcade-coins');if(v!==null)coins=+v||0;localStorage.setItem('arcade-coins',coins+earn)}catch(e){}G._earn=earn;
    if(d.s!=null)g.b=Math.max(g.b||0,d.s);
    if(d.low!=null)g.l=g.l?Math.min(g.l,d.low):d.low;
    if(d.win)g.w=(g.w||0)+1;
    if(d.m!=null)g.m=Math.max(g.m||0,d.m);
    try{localStorage.setItem('arcade-stats',JSON.stringify(s))}catch(e){}
    try{parent.postMessage({type:'arcade-report',id},'*')}catch(e){}},
  // Capa con título, número, línea, texto y botón
  show(ov,{title,num,line,text,btn},fn){
    ov.hidden=false;
    ov.innerHTML=`<div class="card"><h2></h2>${num!=null?'<div class="n"></div>':''}${line?'<p class="rec"></p>':''}${text?'<p class="t"></p>':''}<button class="go"></button></div>`;
    ov.querySelector('h2').textContent=title;
    if(num!=null)ov.querySelector('.n').textContent=num;
    if(line)ov.querySelector('.rec').textContent=line;
    if(text)ov.querySelector('.t').textContent=text;
    if(G._earn){const c=document.createElement('p');c.className='coins';c.textContent=G.t(`+${G._earn} monedas 🪙`,`+${G._earn} coins 🪙`);ov.querySelector('.go').before(c);G._earn=0}
    const b=ov.querySelector('.go');b.textContent=btn||G.t('Otra vez','Play again');b.onclick=()=>{ov.hidden=true;fn()};
    setTimeout(()=>b.focus(),50);
  },
  recLine(rec,best,unit=''){return rec?G.t('¡Nuevo récord!','New record!'):G.t('Récord: ','Best: ')+best+unit}
};
document.documentElement.lang=G.lang;
G.pause=v=>{const on=v===undefined?!__pz.on:v;if(on===__pz.on)return;__pz.set(on);let pz=document.getElementById('pz');
  if(on){if(!pz){pz=document.createElement('div');pz.id='pz';pz.className='pz';pz.innerHTML='<div class="card"><h2></h2><p></p><button class="go"></button></div>';document.body.appendChild(pz);pz.querySelector('button').onclick=()=>G.pause(false)}
    pz.querySelector('h2').textContent=G.t('En pausa','Paused');pz.querySelector('p').textContent=G.t('Toca Seguir o pulsa Esc para continuar.','Tap Resume or press Esc to continue.');pz.querySelector('button').textContent=G.t('Seguir','Resume');pz.hidden=false;setTimeout(()=>{},0);pz.querySelector('button').focus()}
  else if(pz)pz.hidden=true;
  try{parent.postMessage({type:'arcade-paused',on},'*')}catch(e){}};
addEventListener('keydown',e=>{if(G.storyLock){if(!(e.target.closest&&e.target.closest('.story-ov')))e.stopImmediatePropagation();return}if(G.ownPause)return;if((G.pauseKeys||['p','P','Escape']).includes(e.key)){e.preventDefault();e.stopImmediatePropagation();G.pause()}else if(__pz.on){e.stopImmediatePropagation()}},true);
addEventListener('message',e=>{if(e.data&&e.data.type==='arcade-pause'&&!G.storyLock)G.ownPause&&G.ownPauseFn?G.ownPauseFn():G.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!G.ownPause&&!G.storyLock)G.pause(true)});
document.querySelectorAll('[data-t]').forEach(e=>{const p=e.dataset.t.split('|');e.textContent=G.lang==='en'?p[1]:p[0]});
document.querySelectorAll('[data-ta]').forEach(e=>{const p=e.dataset.ta.split('|');e.setAttribute('aria-label',G.lang==='en'?p[1]:p[0])});
// Pantalla con varias opciones: opts = [[texto, función], ...]
G.choose=(ov,{title,text},opts)=>{ov.hidden=false;ov.innerHTML='<div class="card"><h2></h2>'+(text?'<p class="t"></p>':'')+'<div class="opts"></div></div>';
  ov.querySelector('h2').textContent=title;if(text)ov.querySelector('.t').textContent=text;
  if(G._earn){const c=document.createElement('p');c.className='coins';c.textContent=G.t(`+${G._earn} monedas 🪙`,`+${G._earn} coins 🪙`);ov.querySelector('.opts').before(c);G._earn=0}
  const box=ov.querySelector('.opts');opts.forEach(([l,fn],i)=>{const b=document.createElement('button');b.className='go'+(i?' alt':'');b.textContent=l;b.onclick=()=>{ov.hidden=true;fn()};box.appendChild(b)});setTimeout(()=>box.firstChild.focus(),50)};
// Música de fondo generada: una melodía distinta para cada juego
(()=>{let on=false,gain=null,timer=null,step=0,next=0,cfg=null;
  const want=()=>{try{return localStorage.getItem('arcade-music')!=='0'}catch(e){return true}};
  function setup(){const id=(location.pathname.split('/').pop()||'x').replace('.html','');let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;
    let x=h||1;const r=()=>((x=(x*1103515245+12345)%2147483648)/2147483648);
    const sc=[[0,2,4,7,9],[0,3,5,7,10],[0,2,4,7,9]][h%3],root=[196,220,233,262,294][h%5];
    cfg={sc,root,st:60/(100+(h%6)*8)/2,mel:Array.from({length:32},(_,i)=>i%4===0||r()<.55?Math.floor(r()*7):-1),prog:[[0,3,4,2],[0,4,3,4],[0,2,3,4],[0,3,1,4]][h%4],lead:['square','triangle','sawtooth'][h%3]}}
  const fq=d=>{const n=cfg.sc.length;return cfg.root*Math.pow(2,(cfg.sc[((d%n)+n)%n]+12*Math.floor(d/n))/12)};
  function note(f,t,d,type,v){const a=G.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(gain);o.start(t);o.stop(t+d+.02)}
  function hat(t){const a=G.ac,b=a.createBuffer(1,a.sampleRate*.04,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();f.type='highpass';f.frequency.value=6000;g.gain.value=.25;s.buffer=b;s.connect(f).connect(g).connect(gain);s.start(t)}
  function tick(){if(!on)return;const a=G.ac;if(next<a.currentTime)next=a.currentTime+.05;
    while(next<a.currentTime+.35){const i=step%32,bar=Math.floor(i/8),ch=cfg.prog[bar];
      const m=cfg.mel[i];if(m>=0)note(fq(m+ch+5),next,cfg.st*1.6,cfg.lead,.22);
      if(i%2===0)note(fq(ch)/2,next,cfg.st*1.8,'triangle',.5);
      if(i%4===2)hat(next);if(i%8===0)note(fq(ch+2),next,cfg.st*6,'sine',.14);
      next+=cfg.st;step++}
    timer=setTimeout(tick,120)}
  G.music=v=>{if(v===false||G.noMusic||!want()){on=false;if(gain){gain.gain.setTargetAtTime(0,G.ac.currentTime,.05)}clearTimeout(timer);return}
    if(on)return;try{G.ac=G.ac||new (window.AudioContext||window.webkitAudioContext)();if(G.ac.state==='suspended')G.ac.resume()}catch(e){return}
    if(!cfg)setup();if(!gain){gain=G.ac.createGain();gain.connect(G.ac.destination)}gain.gain.setTargetAtTime(.05,G.ac.currentTime,.1);on=true;next=0;tick()};
  const kick=()=>{if(!on&&want())G.music(true)};addEventListener('pointerdown',kick,true);addEventListener('keydown',kick,true);
  addEventListener('message',e=>{if(e.data&&e.data.type==='arcade-music'){try{localStorage.setItem('arcade-music',e.data.on?'1':'0')}catch(x){}G.music(!!e.data.on)}});
})();
// Aviso corto arriba (por ejemplo al atrapar un poder)
G.flash=t=>{const d=document.createElement('div');d.className='flash';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1500)};
// Barra de poderes con botones: list=[{id,ic,n:[es,en],c:usos,fn:()=>false si no se pudo usar, passive}]
G.powers=list=>{let bar=document.querySelector('.pw');if(!bar){bar=document.createElement('div');bar.className='pw';document.querySelector('.hud').after(bar)}
  G._pw=list.map(p=>Object.assign({},p));const draw=()=>{bar.innerHTML='';G._pw.forEach(p=>{const b=document.createElement('button');b.type='button';
    b.innerHTML=`<span>${p.ic}</span> <span></span> <b>×${p.c}</b>`;b.children[1].textContent=G.t(...p.n);b.disabled=!p.c||!!p.passive;if(p.passive)b.classList.add('pas');
    b.onclick=()=>{if(!p.c||__pz.on)return;if(p.fn()!==false){p.c--;G.beep(990,.08,'triangle');draw()}};bar.appendChild(b)})};G._pwDraw=draw;draw()};
G.pwSet=(id,c)=>{const p=(G._pw||[]).find(x=>x.id===id);if(p){p.c=c;G._pwDraw()}};
G.pwGet=id=>((G._pw||[]).find(x=>x.id===id)||{}).c||0;

// ===== Modo historia: misión, jefe final, victoria y derrota =====
(()=>{const q=new URLSearchParams(location.search);if(!q.has('story')||typeof STORY==='undefined')return;
  const id=(location.pathname.split('/').pop()||'').replace('.html',''),ci=STORY.findIndex(c=>c.id===id);if(ci<0)return;
  const ch=STORY[ci],T=(a)=>G.t(a[0],a[1]),up=m=>{try{parent.postMessage(m,'*')}catch(e){}};
  G.story=ch;let phase='goal',won=false,failed=false,tLeft=ch.time,lastHp=ch.hp,tauntT=5,prevNow=Date.now(),bonus=0,atkT=6,fig=null,shot=null;
  const BP=`background-position:${ci%6/5*100}% ${Math.floor(ci/6)/4*100}%`,maxB=Math.ceil(ch.hp*.5),dmgX=Math.max(1,Math.ceil(ch.hp*.06)),healX=Math.max(1,Math.ceil(ch.hp*.08));
  {const st=document.createElement('style');st.textContent=`.bossimg{width:150px;height:150px;margin:0 auto;background:url(img/bosses.png) 0 0/600% 500% no-repeat;filter:drop-shadow(0 8px 10px #0008)}
  .bossfig{position:absolute;right:10px;top:10px;width:120px;height:120px;z-index:15;pointer-events:none;background:url(img/bosses.png) 0 0/600% 500% no-repeat;filter:drop-shadow(0 8px 10px #0008);animation:bfloat 2.4s ease-in-out infinite;transition:right .8s,top .8s}
  @keyframes bfloat{50%{transform:translateY(-10px) rotate(-3deg)}}
  .bossfig.in{animation:bin .7s cubic-bezier(.3,1.5,.5,1),bfloat 2.4s .7s ease-in-out infinite}@keyframes bin{from{transform:translateY(-160px) scale(.4);opacity:0}}
  .bossfig.hit{animation:bhit .35s}@keyframes bhit{20%{transform:translateX(-10px) scale(.92);filter:brightness(2.2) drop-shadow(0 0 12px #fff)}60%{transform:translateX(8px)}}
  .bossfig.wind{animation:bwind .7s ease-in}@keyframes bwind{50%{transform:scale(1.2);filter:drop-shadow(0 0 18px #ff2a2a) brightness(1.2)}}
  .bossfig .ex{position:absolute;left:-14px;top:-6px;font:900 34px sans-serif;color:#ff3d3d;text-shadow:0 2px 0 #fff,0 0 8px #fff}
  .bdmg{position:absolute;z-index:16;font:900 26px "Baloo 2",sans-serif;color:#fff;text-shadow:0 2px 0 #000a,0 0 10px #ff3d7f;pointer-events:none;animation:bdmg 1s forwards}.bdmg.heal{color:#7dff9a;text-shadow:0 2px 0 #000a,0 0 10px #3fbf6a}
  @keyframes bdmg{to{transform:translateY(-50px);opacity:0}}
  .bshot{position:absolute;z-index:17;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;cursor:pointer;background:radial-gradient(circle at 35% 30%,#fff,#ffd0e0 18%,#ff3d7f 45%,#8a0a3a 75%);box-shadow:0 0 22px 6px #ff3d7faa;animation:bspin .5s linear infinite;touch-action:none}
  .bshot::after{content:"✋";position:absolute;inset:0;display:grid;place-items:center;font-size:22px;opacity:.85}
  @keyframes bspin{to{filter:hue-rotate(40deg)}}.bshot.pop{animation:bpop .3s forwards;pointer-events:none}@keyframes bpop{to{transform:scale(2.2);opacity:0}}`;document.head.appendChild(st)}
  const stage=()=>{const e=document.querySelector('.stage')||document.body;if(getComputedStyle(e).position==='static')e.style.position='relative';return e};
  function pop(txt,heal){if(!fig)return;const d=document.createElement('div');d.className='bdmg'+(heal?' heal':'');d.textContent=txt;d.style.left=(fig.offsetLeft+30)+'px';d.style.top=(fig.offsetTop+20)+'px';stage().appendChild(d);setTimeout(()=>d.remove(),1000)}
  function showFig(){if(fig)return;fig=document.createElement('div');fig.className='bossfig in';fig.setAttribute('style',BP);stage().appendChild(fig);G.sfx&&G.sfx('boss')}
  function hitFig(){if(!fig)return;fig.classList.remove('hit','in','wind');void fig.offsetWidth;fig.classList.add('hit')}
  function attack(){if(!fig||shot||won||failed)return;fig.classList.remove('hit','in');void fig.offsetWidth;fig.classList.add('wind');const ex=document.createElement('span');ex.className='ex';ex.textContent='!';fig.appendChild(ex);
    setTimeout(()=>{ex.remove();if(won||failed||!fig)return;const st=stage(),W=st.clientWidth,H=st.clientHeight;shot=document.createElement('div');shot.className='bshot';shot.title=G.t('¡Tócalo para desviarlo!','Tap it to deflect it!');
      const x0=fig.offsetLeft+60,y0=fig.offsetTop+70,x1=W*(.2+Math.random()*.6),y1=H*(.55+Math.random()*.35);shot.style.left=x0+'px';shot.style.top=y0+'px';st.appendChild(shot);
      let t=0;const dur=2.4;const sh=shot;const mv=setInterval(()=>{if(sh!==shot){clearInterval(mv);return}if(G.storyLock)return;t+=.05;const k=Math.min(1,t/dur),e=k*k*(3-2*k);sh.style.left=(x0+(x1-x0)*e)+'px';sh.style.top=(y0+(y1-y0)*e-Math.sin(k*Math.PI)*60)+'px';sh.style.transform=`scale(${.7+k*.6})`;
        if(k>=1){clearInterval(mv);shot=null;sh.classList.add('pop');setTimeout(()=>sh.remove(),300);if(won||failed)return;G.shake&&G.shake();G.sfx&&G.sfx('hurt');const h=Math.min(healX,maxB-bonus);if(h>0){bonus+=h;pop('+'+h,1);G.flash(G.t('¡El jefe te pegó y se curó!','The boss hit you and healed!'))}}},50);
      const hit=e=>{e.preventDefault();e.stopPropagation();if(sh!==shot)return;clearInterval(mv);shot=null;sh.classList.add('pop');setTimeout(()=>sh.remove(),300);G.sfx&&G.sfx('zap');bonus-=dmgX;pop('−'+dmgX);hitFig();G.flash(G.t('¡Desviado! Daño extra','Deflected! Bonus damage'));setTimeout(tick,30)};
      sh.addEventListener('pointerdown',hit);G.sfx&&G.sfx('zap')},700)}
  const oc=G.choose;G.choose=(ov,o,opts)=>oc(ov,o,opts.slice(0,1));
  const bar=document.createElement('div');bar.className='sbar';document.body.prepend(bar);
  const prog=()=>{try{return G.prog?Math.max(0,+G.prog()||0):0}catch(e){return null}};
  function drawBar(p){if(phase==='goal'){const v=Math.min(ch.goal,p);bar.innerHTML=`<span class="sc">${G.t('Capítulo','Chapter')} ${ci+1}</span><span class="sm"></span><span class="sp"><i style="width:${v/ch.goal*100}%"></i></span><b>${v}/${ch.goal}</b>`;bar.querySelector('.sm').textContent=G.t('Misión: ','Mission: ')+ch.goal+' '+T(ch.u)}
    else{const hp=Math.max(0,ch.hp+bonus-(p-ch.goal));bar.innerHTML=`<span class="bi" style="width:30px;height:30px;display:inline-block;vertical-align:middle;background:url(img/bosses.png) 0 0/600% 500% no-repeat;${BP}"></span><span class="sm"></span><span class="sp hp"><i style="width:${Math.min(100,hp/ch.hp*100)}%"></i></span><b>${hp}</b>${ch.time?`<span class="st">⏱ ${Math.ceil(tLeft)}</span>`:''}<span class="tt" hidden></span>`;bar.querySelector('.sm').textContent=T(ch.boss);
      if(hp<lastHp){const bi=bar.querySelector('.bi');bi.classList.add('hit');hitFig();if(lastHp-hp>0&&phase==='boss')pop('−'+(lastHp-hp));const d=document.createElement('span');d.className='dmg';d.textContent='−'+(lastHp-hp);bar.appendChild(d)}lastHp=hp}}
  function ovl(html){G.storyLock=true;__pz.set(true);let o=document.querySelector('.story-ov');if(!o){o=document.createElement('div');o.className='story-ov';document.body.appendChild(o)}o.hidden=false;o.innerHTML=html;return o}
  function close(){const o=document.querySelector('.story-ov');if(o)o.hidden=true;G.storyLock=false;__pz.set(false)}
  function bossIntro(){phase='intro';G.beep(110,.6,'sawtooth',.06);const o=ovl(`<div class="scard"><div class="bossimg shake" style="${BP}"></div><small>${G.t('¡Apareció el jefe final!','The final boss appears!')}</small><h2></h2><p class="q"></p><p></p><button class="go">${G.t('¡A pelear!','Fight!')}</button></div>`);
    o.querySelector('h2').textContent=T(ch.boss);o.querySelector('.q').textContent='«'+T(ch.tt)+'»';
    o.querySelectorAll('p')[1].textContent=G.t(`Quítale ${ch.hp} ${ch.u[0]} de vida`,`Take away ${ch.hp} ${ch.u[1]} of health`)+(ch.time?G.t(` en ${ch.time} segundos.`,` within ${ch.time} seconds.`):G.t(' antes de que termine el juego.',' before the game ends.'));
    const b=o.querySelector('button');b.onclick=()=>{phase='boss';tLeft=ch.time;prevNow=Date.now();atkT=4+Math.random()*2;close();showFig()};setTimeout(()=>b.focus(),60)}
  function win(){if(won||failed)return;won=true;up({type:'story-win',id});G.sfx('fanfare');G.confetti(180);
    const o=ovl(`<div class="scard win"><div class="bigic">🏆</div><small>${G.t('Capítulo','Chapter')} ${ci+1} ${G.t('superado','complete')}</small><h2></h2><p></p><button class="go">${G.t('Continuar','Continue')}</button></div>`);
    o.querySelector('h2').textContent=G.t('¡Venciste a ','You beat ')+T(ch.boss)+'!';o.querySelector('p').textContent=G.t('Desbloqueaste este juego en el modo normal.','You unlocked this game in normal mode.');
    const b=o.querySelector('button');b.onclick=()=>up({type:'story-exit'});setTimeout(()=>b.focus(),60)}
  function fail(why){if(won||failed)return;failed=true;G.beep(130,.5,'sawtooth',.06);
    const o=ovl(`<div class="scard">${phase==='goal'?'<div class="bigic">💫</div>':`<div class="bossimg" style="${BP}"></div>`}<h2></h2><p></p><div class="opts"><button class="go">${G.t('Reintentar','Try again')}</button><button class="go alt">${G.t('Volver al mapa','Back to map')}</button></div></div>`);
    o.querySelector('h2').textContent=phase==='goal'?G.t('No completaste la misión','Mission failed'):T(ch.boss)+G.t(' te ganó',' beat you');
    o.querySelector('p').textContent=why||G.t('¡No te rindas! Inténtalo otra vez.','Don’t give up! Try again.');
    const[b1,b2]=o.querySelectorAll('button');b1.onclick=()=>location.reload();b2.onclick=()=>up({type:'story-exit'});setTimeout(()=>b1.focus(),60)}
  function tick(){if(won||failed)return;const p=prog();if(p==null)return;const now=Date.now(),dt=(now-prevNow)/1000;prevNow=now;
    if(phase==='goal'&&p>=ch.goal){if(p>=ch.goal+ch.hp){phase='boss';drawBar(p);return win()}drawBar(p);return bossIntro()}
    if(phase==='boss'){if(p-ch.goal>=ch.hp+bonus){drawBar(p);if(fig){fig.style.transition='transform .8s,opacity .8s';fig.style.animation='none';fig.style.transform='rotate(200deg) scale(.2) translateY(200px)';fig.style.opacity='0'}if(shot){shot.remove();shot=null}return win()}
      if(!G.storyLock&&(atkT-=dt)<=0){atkT=5.5+Math.random()*3;attack()}if(ch.time){tLeft-=dt;if(tLeft<=0){tLeft=0;drawBar(p);return fail(G.t('Se acabó el tiempo para vencer al jefe.','You ran out of time to beat the boss.'))}}
      if((tauntT-=dt)<=0){tauntT=8;const t=bar.querySelector('.tt');if(t){t.textContent=T(ch.tt);t.hidden=false;setTimeout(()=>t.hidden=true,2200)}}}
    if(phase!=='intro')drawBar(p)}
  setInterval(tick,150);drawBar(0);
  const or=G.report;G.report=(gid,d)=>{or(gid,d);setTimeout(()=>{tick();if(!ch.cont&&!won)fail()},30)};
})();
/* ===== richer sound, effects, celebrations ===== */
(function(){
  const AC=()=>{G.ac=G.ac||new (window.AudioContext||window.webkitAudioContext)();return G.ac};
  let bus=null;function out(){const a=AC();if(bus)return bus;const comp=a.createDynamicsCompressor();comp.connect(a.destination);
    const dl=a.createDelay(.5);dl.delayTime.value=.13;const fb=a.createGain();fb.gain.value=.22;const wet=a.createGain();wet.gain.value=.18;
    const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;dl.connect(lp).connect(fb).connect(dl);lp.connect(wet).connect(comp);
    const dry=a.createGain();dry.connect(comp);dry.connect(dl);bus=dry;return bus}
  let noiseBuf=null;function noise(){const a=AC();if(noiseBuf)return noiseBuf;noiseBuf=a.createBuffer(1,a.sampleRate*.6,a.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return noiseBuf}
  function tone(f,d,type,v,t0=0,slide=0){const a=AC(),t=a.currentTime+t0,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),g2=a.createGain(),lp=a.createBiquadFilter();
    o.type=type;o2.type=type==='square'?'triangle':'sine';o.frequency.setValueAtTime(f,t);o2.frequency.setValueAtTime(f*2.003,t);if(slide){o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);o2.frequency.exponentialRampToValueAtTime(Math.max(30,f*2*slide),t+d)}
    lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*6+800),t);lp.Q.value=.7;g2.gain.value=.22;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(v*.6,t+Math.min(.06,d*.4));g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(lp);o2.connect(g2).connect(lp);lp.connect(g).connect(out());o.start(t);o2.start(t);o.stop(t+d+.02);o2.stop(t+d+.02)}
  function nz(d,v,f0,f1,t0=0,type='bandpass'){const a=AC(),t=a.currentTime+t0,s=a.createBufferSource(),bp=a.createBiquadFilter(),g=a.createGain();s.buffer=noise();bp.type=type;bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+d);bp.Q.value=1.2;
    g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bp).connect(g).connect(out());s.start(t);s.stop(t+d+.02)}
  G.beep=function(f,d=.1,type='sine',v=.08){if(!G.sound)return;try{tone(f,Math.max(.05,d),type,Math.min(.3,v*1.4))}catch(e){}};
  G.sfx=function(n){if(!G.sound)return;try{switch(n){
    case'coin':tone(988,.08,'square',.06);tone(1319,.25,'square',.06,.07);break;
    case'pop':nz(.12,.5,2400,400);tone(520,.06,'triangle',.08,0,.4);break;
    case'splash':nz(.45,.35,1800,250);nz(.25,.2,600,200,.08,'lowpass');break;
    case'whistle':tone(2350,.18,'sine',.12);tone(2350,.32,'sine',.12,.22);break;
    case'hit':nz(.16,.45,900,120,0,'lowpass');tone(140,.16,'sine',.18,0,.5);break;
    case'kick':nz(.08,.5,1200,300);tone(90,.12,'sine',.25,0,.6);break;
    case'jump':tone(330,.16,'triangle',.08,0,2.2);break;
    case'hurt':tone(330,.12,'sawtooth',.08,0,.6);tone(220,.22,'sawtooth',.07,.1,.6);nz(.2,.2,700,150);break;
    case'fanfare':[523,659,784,1047].forEach((f,i)=>tone(f,i===3?.6:.16,'square',.06,i*.12));tone(784,.6,'triangle',.05,.36);break;
    case'lose':[440,392,330,262].forEach((f,i)=>tone(f,i===3?.5:.2,'triangle',.08,i*.18));break;
    case'boss':tone(110,.5,'sawtooth',.12,0,.7);nz(.5,.25,400,80,0,'lowpass');break;
    case'zap':tone(1400,.18,'sawtooth',.06,0,.25);break;
  }}catch(e){}};
  // confetti
  G.confetti=function(n=140){const st=document.querySelector('.stage')||document.body,cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:20';
    if(getComputedStyle(st).position==='static')st.style.position='relative';st.appendChild(cv);const r=st.getBoundingClientRect(),k=devicePixelRatio||1;cv.width=r.width*k;cv.height=r.height*k;const x=cv.getContext('2d');x.scale(k,k);
    const C=['#ff3d7f','#ffc23d','#2fb3d8','#3fbf6a','#8a6cff','#ffffff'],P=[];for(let i=0;i<n;i++)P.push({x:r.width/2+(Math.random()-.5)*r.width*.3,y:r.height*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*7+4,a:Math.random()*6,va:(Math.random()-.5)*.4,c:C[i%C.length],sh:i%3});
    let t0=performance.now();(function f(t){const e=(t-t0)/1000;x.clearRect(0,0,r.width,r.height);for(const p of P){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.globalAlpha=Math.max(0,1-e/3);x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;if(p.sh===0)x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);else if(p.sh===1){x.beginPath();x.arc(0,0,p.s/3,0,7);x.fill()}else{x.beginPath();x.moveTo(0,-p.s/2);x.lineTo(p.s/2,p.s/2);x.lineTo(-p.s/2,p.s/2);x.fill()}x.restore()}
      if(e<3.2)requestAnimationFrame(f);else cv.remove()})(t0)};
  const css=document.createElement('style');css.textContent=`@keyframes gshake{10%,90%{transform:translate(-2px,1px)}20%,80%{transform:translate(4px,-2px)}30%,50%,70%{transform:translate(-6px,2px)}40%,60%{transform:translate(6px,-1px)}}
  .gshake{animation:gshake .45s}.ghurt{position:absolute;inset:0;pointer-events:none;z-index:19;box-shadow:inset 0 0 80px 20px #ff203099;animation:ghurt .6s forwards}@keyframes ghurt{to{opacity:0}}
  .card.gwin{animation:gwin .6s cubic-bezier(.3,1.6,.5,1)}@keyframes gwin{from{transform:scale(.6) rotate(-4deg);opacity:0}}
  .card.glose{animation:glose .7s cubic-bezier(.3,1.4,.5,1)}@keyframes glose{from{transform:translateY(-60px);opacity:0}}
  .card .n.gpop{animation:gpop .9s .2s both}@keyframes gpop{0%{transform:scale(.3)}60%{transform:scale(1.25)}100%{transform:scale(1)}}`;(document.head||document.documentElement).appendChild(css);
  G.shake=function(){const st=document.querySelector('.stage');if(!st)return;st.classList.remove('gshake');void st.offsetWidth;st.classList.add('gshake');const h=document.createElement('div');h.className='ghurt';if(getComputedStyle(st).position==='static')st.style.position='relative';st.appendChild(h);setTimeout(()=>h.remove(),650)};
  // celebrate end screens
  const _show=G.show;G.show=function(ov,o,fn){const r=_show.apply(this,arguments);try{if(o&&o.num!=null){const card=ov.querySelector('.card'),rec=o.line===G.t('¡Nuevo récord!','New record!');
    if(card){card.classList.add(rec?'gwin':'glose');const n=card.querySelector('.n');if(n)n.classList.add('gpop')}if(rec){G.confetti();G.sfx('fanfare')}else G.sfx('lose')}}catch(e){}return r};
  // life loss watcher
  addEventListener('DOMContentLoaded',()=>{const lv=document.getElementById('lv');if(!lv)return;let prev=-1;new MutationObserver(()=>{const n=(lv.textContent.match(/♥/g)||[]).length;if(prev>=0&&n<prev){G.shake();G.sfx('hurt')}prev=n}).observe(lv,{childList:true,characterData:true,subtree:true})});
})();
