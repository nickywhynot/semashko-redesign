const get = id=>document.getElementById(id);
const types = [...document.querySelectorAll('.types div button')];
const fields=['Физиотерапия','Лабораторная диагностика','Педиатрия','Педиатрия','Гастроэнтерология','Физиотерапия','Педиатрия','Диетология','Педиатрия','Психотерапия','УЗИ и функциональная диагностика','Детская стоматология','Дерматовенерология','Дерматовенерология'];
const entries=staff.map(([name,post,school,hours,num],i)=>({name,post,school,hours,num,i,group:i<14?1:2,field:fields[i]||(post.includes('физиотерап')?'Физиотерапия':post.includes('массаж')?'Массаж':post.includes('ЛФК')?'ЛФК':post.includes('диагностики')?'Функциональная диагностика':i===39?'Без должности':'Сестринское дело')}));
[...new Set(entries.map(x=>x.field))].sort((a,b)=>a.localeCompare(b,'ru')).forEach(k=>get('field').add(new Option(k,k)));
const dialog=document.querySelector('dialog');
get('more').href=get('source').href;
get('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
function profile(x){
 for(const key of ['name','post','school','hours'])get(key).textContent=x[key];
 get('row').textContent=types[x.group].textContent+' · № '+x.num;
 get('note').textContent=[12,13].includes(x.i)?'В перечне есть две одноимённые записи: № 13 и № 14.':'';
 dialog.showModal();
}
let group=0;
function normalize(s){return s.toLowerCase().replace(/ё/g,'е').trim()}
function render(){
 const f=get('field').value,d=get('day').value,q=normalize(get('q').value).split(/\s+/);
 const matches=entries.filter(x=>(!group||x.group===group)&&(!f||x.field===f)&&(!d||(d==='other'?!x.hours.includes('Пн'):x.hours.includes(d)))&&q.every(t=>normalize(x.name+' '+x.post+' '+x.field).includes(t)));
 types.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)));
 get('count').textContent='Записей: '+matches.length+' из '+staff.length;
 get('empty').hidden=!!matches.length;
 get('results').replaceChildren(...matches.map((x,i)=>{
 const b=document.createElement('button');b.className='person';b.style.animationDelay=Math.min(i,5)*28+'ms';
 const [surname,...rest]=x.name.split(' ');
 b.innerHTML='<span class="who"><b></b><span></span></span><span class="role"></span><span class="hours"></span><span class="arrow" aria-hidden="true">↗</span>';
 b.querySelector('b').textContent=surname;
 b.querySelector('.who span').textContent=rest.join(' ');
 b.querySelector('.role').textContent=x.post+([12,13].includes(x.i)?' · № '+x.num:'');
 for(const part of x.hours.split(' · ')){const line=document.createElement('span');line.textContent=part;b.querySelector('.hours').append(line)}
 b.onclick=()=>profile(x);return b;
 }));
}
types.forEach((b,i)=>b.onclick=()=>{group=i;render()});
get('filters').oninput=render;get('filters').onsubmit=e=>e.preventDefault();
get('reset').onclick=get('empty').querySelector('button').onclick=()=>{get('filters').reset();group=0;render();get('q').focus()};
for(let i=0;i<24;i++){const line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('d','M-30 '+(205+i*5)+' C170 '+(-70+i*11)+' 250 '+(390+i*4)+' 460 '+(152+i*3)+' S700 '+(105+i*6)+' 770 80');get('lines').append(line)}
render();
