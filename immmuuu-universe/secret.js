(()=>{const q=s=>document.querySelector(s), room=q('#room'), back=[q('main'),q('nav')]; let timer;
const bloomBtn=q('#secretBloomBtn'), bouquet=q('#bouquet');
for(const [sel,key] of [['h2','heading'],['.line','line'],['.sig','signature']])bouquet.querySelector(sel).textContent=BOUQUET[key];
const paper=q('#secretPaper'), end=q('#secretEnd'), open=q('#secretOpen'), env=q('#secretEnv');
function reset(){clearInterval(timer);paper.hidden=end.hidden=true;open.hidden=env.hidden=false;env.classList.remove('open');room.classList.remove('leaving','bloom');bloomBtn.hidden=bouquet.hidden=true}
function show(on){reset();room.hidden=!on;back.forEach(e=>e.inert=on);document.body.style.overflow=on?'hidden':'';
 if(on){room.scrollTop=0;open.focus()}else q('#secretHeart').focus({preventScroll:true})}
const finish=()=>{clearInterval(timer);paper.textContent=SECRET_LETTER;end.hidden=false;bloomBtn.hidden=false};
bloomBtn.onclick=()=>{bloomBtn.hidden=true;room.classList.add('leaving');timer=setTimeout(()=>{room.classList.replace('leaving','bloom');bouquet.hidden=false;room.scrollTop=0},900)};
q('#secretHeart').onclick=()=>show(true);q('#secretReturn').onclick=()=>show(false);
addEventListener('keydown',e=>e.key==='Escape'&&!room.hidden&&show(false));
open.onclick=()=>{open.hidden=true;env.classList.add('open');timer=setTimeout(()=>{env.hidden=true;paper.hidden=false;paper.textContent='';let i=0;
 timer=setInterval(()=>{paper.textContent=SECRET_LETTER.slice(0,++i);if(i>=SECRET_LETTER.length)finish()},35)},800)};
paper.onclick=finish;
for(let i=0;i<20;i++){const s=document.createElement('img');s.src=`assets/stickers/${['petal','rose','petal','sparkles'][i%4]}.svg`;s.alt='';s.className='petal';s.style.cssText=`left:${Math.random()*92}%;animation-duration:${9+Math.random()*7}s;animation-delay:-${Math.random()*12}s`;q('#petals').append(s)}
})();
