const $=s=>document.querySelector(s), pages=[...document.querySelectorAll('section')], bgm=$('#bgm'), music=$('#music');
let at=0, typed=false;
const scenes=['opening','letter','garden','moonlit','sunfield','finale'];const scene=n=>$('#bg').style.backgroundImage=`url(assets/images/backgrounds/${scenes[n]}.webp)`;scene(0);
const store=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch{return null}};
function play(on){store('music',on?'on':'off');on?bgm.play().catch(()=>play(false)):bgm.pause()}
const state=()=>{music.classList.toggle('playing',!bgm.paused);music.querySelector('b').textContent=bgm.paused?'Play':'Pause'};bgm.onplay=bgm.onpause=state;
$('#vol').oninput=e=>bgm.volume=e.target.value;
music.onclick=()=>play(bgm.paused);
function go(n){at=Math.max(0,Math.min(n,pages.length-1));pages.forEach((p,i)=>p.classList.toggle('on',i===at));scrollTo(0,0);
 $('#back').disabled=at===0;$('#next').textContent=at===0?'Open Your Surprise 💌':at===5?'Start again':'Next page';$('#dots').textContent=`${at+1} of 6`;
 scene(at);document.body.classList.toggle('finale',at===5)}
$('#enter').onclick=e=>{e.target.hidden=true;$('#player').hidden=false;$('nav').hidden=false;bgm.volume=$('#vol').value;play(store('music')!=='off');go(0)};
$('#next').onclick=()=>go(at===5?0:at+1);$('#back').onclick=()=>go(at-1);
$('#env').onclick=()=>{if(typed)return;typed=true;$('#env').classList.add('open');setTimeout(()=>{const l=$('#letter');l.hidden=false;
 const seen=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.animationDelay=i*.45+'s';e.target.classList.add('in');seen.unobserve(e.target)}));
 LETTER.split(/\n\s*\n/).forEach(t=>{const head=t.startsWith('## '),p=document.createElement(head?'h3':'p');p.textContent=head?t.slice(3):t;l.append(p);seen.observe(p)});
 l.scrollIntoView({behavior:'smooth'})},700)};
REASONS.forEach((r,i)=>{const b=document.createElement('button');b.innerHTML=`<img src="assets/stickers/${['heart','blossom','bow','butterfly'][i%4]}.svg" alt="Reason ${i+1}">`;b.onclick=()=>{b.textContent=r;b.classList.add('shown')};$('#reasons').append(b)});
function bit(ch,cls,x,y,dur){const s=document.createElement('span');ch.length>2?s.innerHTML=`<img src="assets/stickers/${ch}.svg" alt="">`:s.textContent=ch;s.className=cls;s.style.cssText=`left:${x}%;top:${y}%;animation-duration:${dur}s;animation-delay:-${Math.random()*dur}s`;$('#sky').append(s);return s}
for(let i=0;i<30;i++)bit('✦','star',Math.random()*100,Math.random()*100,2+Math.random()*3);
for(let i=0;i<12;i++)bit(['sunflower','heart','petal','blossom'][i%4],'fall',Math.random()*95,0,9+Math.random()*8);
function burst(x,y){for(let i=0;i<24;i++){const s=document.createElement('b'),a=i/24*6.283,d=50+Math.random()*60;s.className='spark';s.style.cssText=`left:${x}px;top:${y}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px`;document.body.append(s);setTimeout(()=>s.remove(),1200)}}
setInterval(()=>{if(at===5&&!document.hidden)burst(Math.random()*innerWidth,Math.random()*innerHeight*.6)},900);
document.querySelectorAll('.stickers button').forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect();burst(r.x+r.width/2,r.y)});
addEventListener('pointermove',e=>$('#sky').style.transform=`translate(${(e.clientX/innerWidth-.5)*-12}px,${(e.clientY/innerHeight-.5)*-12}px)`);
