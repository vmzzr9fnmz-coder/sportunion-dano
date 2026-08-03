
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const cd=document.querySelector('.countdown');
if(cd){const target=new Date(cd.dataset.date).getTime();const update=()=>{let d=Math.max(0,target-Date.now());const vals={days:Math.floor(d/86400000)};d%=86400000;vals.hours=Math.floor(d/3600000);d%=3600000;vals.minutes=Math.floor(d/60000);vals.seconds=Math.floor((d%60000)/1000);for(const [k,v] of Object.entries(vals)){const el=document.getElementById(k);if(el)el.textContent=String(v).padStart(2,'0')}};update();setInterval(update,1000)}

const revealObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObs.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const f=btn.dataset.filter;document.querySelectorAll('[data-category]').forEach(card=>card.classList.toggle('hidden',f!=='all'&&card.dataset.category!==f));
}));
