const find=s=>document.querySelector(s), menu=find('#hamb'),nav=find('#navigation');
function expand(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Закрыть':'Меню'}
menu.onclick=()=>expand(!nav.classList.contains('open'));nav.onclick=()=>expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);menu.focus()}});
const facts=[find('#info').textContent,'На территории четыре спальных корпуса, столовая и лечебный корпус. В киноконцертном зале проходят детские мероприятия.','У санатория свой пляж длиной 250 метров. Здесь есть навесы, душевые и волейбольная площадка.'];
document.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-stop]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.stop===b.dataset.stop)));find('#info').textContent=facts[+b.dataset.stop]});
find('.sun-tap').onclick=()=>find('.drawing').classList.toggle('greet');
find('.rays').innerHTML=Array.from({length:18},(_,i)=>'<rect x="218" y="34" width="12" height="22" rx="6" transform="rotate('+i*20+' 224 146)" fill="#E9A76F"/>').join('');
find('.ribbons').innerHTML=Array.from({length:36},(_,i)=>'<path d="M-5 '+(206+i)+' C185 '+(70-i*3)+' 194 '+(490-i*5)+' 346 '+(200-i*3)+' S535 '+(77+i*10)+' 720 '+(120+i*3)+'" style="animation-delay:-'+i*.077+'s"/>').join('');
