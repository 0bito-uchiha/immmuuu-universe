(()=>{const q=s=>document.querySelector(s), box=q('#countdown'), chip=q('#countChip'), cv=q('#fx'), cx=cv.getContext('2d'), envelope=q('#countEnvelope');
// New Year midnight in Pakistan (UTC+5).
const NEW_YEAR=Date.parse('2027-01-01T00:00:00+05:00');
// Local-only preview: ?test=60, ?test=10 or ?test=party
const local=['localhost','127.0.0.1',''].includes(location.hostname), test=local&&new URLSearchParams(location.search).get('test');
const target=test?Date.now()+(test==='party'?0:Number(test)*1000||60000):NEW_YEAR;
let state='',timer,frame,launcher;
q('#testTag').hidden=!test;
q('#party h1').textContent=CELEBRATION.title;q('.subtitle').textContent=CELEBRATION.subtitle;q('.message').textContent=CELEBRATION.message;
const pad=n=>String(n).padStart(2,'0');
function show(on){box.hidden=!on;document.body.classList.toggle('counting',on);[q('main'),q('nav')].forEach(e=>e.inert=on);document.body.style.overflow=on?'hidden':'';if(on&&state==='party')fire();else stop()}
function tick(){clearTimeout(timer);const ms=target-Date.now();
 if(ms<=0){if(state!=='party'){state='party';q('#counting').hidden=true;q('#party').hidden=false;box.classList.add('lit');chip.textContent='🎆 2027';envelope.classList.add('ready');envelope.setAttribute('aria-label','Open your New Year letter');q('#countEnvelopeText').textContent='Open our first letter 💌';show(true)}return}
 const s=Math.ceil(ms/1000),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;
 const final=s<=60,big=q('#big');q('#units').hidden=final;big.hidden=!final;
 q('#units').innerHTML=[[d,'Days'],[h,'Hours'],[m,'Minutes'],[s%60,'Seconds']].map(([v,l])=>`<div><b>${pad(v)}</b>${l}</div>`).join('');
 chip.textContent=`⏳ ${d?d+'d ':''}${pad(h)}:${pad(m)}:${pad(s%60)}`;
 if(final){const t=`00:${pad(Math.floor(s/60))}:${pad(s%60)}`;if(big.textContent!==t){big.textContent=t;big.classList.remove('beat');void big.offsetWidth;big.classList.add('beat')}if(state!=='final'){state='final';show(true)}}
 timer=setTimeout(tick,Math.min(1000,ms%1000||1000))}
let parts=[];
function burst(){const w=cv.width,h=cv.height,x=w*(.12+Math.random()*.76),y=h*(.08+Math.random()*.5),c=['#ffd56a','#ffb627','#ff7eb6','#F8C8DC'][Math.random()*4|0],heart=Math.random()<.25,v=Math.min(w,900)/130;
 for(let i=0;i<70&&parts.length<500;i++){const a=i/70*6.283,r=heart?v/15:v*(.4+Math.random()*.6);parts.push({x,y,c,life:1,vx:heart?r*16*Math.sin(a)**3:Math.cos(a)*r,vy:heart?-r*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)):Math.sin(a)*r})}}
function draw(){cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(0,0,cv.width,cv.height);cx.globalCompositeOperation='lighter';parts=parts.filter(p=>p.life>0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+.04;p.life-=.012;cx.globalAlpha=Math.max(p.life,0);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,2.2,0,6.283);cx.fill()}cx.globalAlpha=1;frame=requestAnimationFrame(draw)}
function fire(){stop();cv.width=innerWidth;cv.height=innerHeight;burst();burst();burst();draw();launcher=setInterval(()=>!document.hidden&&burst(),matchMedia('(prefers-reduced-motion:reduce)').matches?1800:550)}
function stop(){clearInterval(launcher);cancelAnimationFrame(frame);parts=[];if(cv.width&&cv.height)cx.clearRect(0,0,cv.width,cv.height)}
addEventListener('resize',()=>{cv.width=innerWidth;cv.height=innerHeight});
for(let i=0;i<22;i++){const s=document.createElement('img');s.src=`assets/stickers/${['petal','rose','heart','petal','blossom'][i%5]}.svg`;s.alt='';s.className='petal';s.style.cssText=`left:${Math.random()*94}%;animation-duration:${8+Math.random()*7}s;animation-delay:-${Math.random()*12}s`;q('#rain').append(s)}
envelope.onclick=()=>{if(state!=='party'){q('#countMessage').textContent='Meri pyaari Eemmaaa, wait till midnight… 💗';q('#countMessage').classList.remove('message-pop');void q('#countMessage').offsetWidth;q('#countMessage').classList.add('message-pop');return}
 show(false);const enter=q('#enter');if(enter&&!enter.hidden)enter.click();q('#next').click();q('#env').click();};
q('#countClose').hidden=true;
q('#countMusic').onclick=()=>{q('#player').hidden=false;bgm.volume=q('#vol').value;play(true)};
const label=()=>q('#countMusic').hidden=!bgm.paused;bgm.addEventListener('play',label);bgm.addEventListener('pause',label);
document.addEventListener('visibilitychange',()=>!document.hidden&&tick());addEventListener('pageshow',tick);
show(true);tick();
})();