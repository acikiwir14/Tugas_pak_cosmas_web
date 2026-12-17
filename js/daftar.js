const rows = document.querySelector('.rows');
const articles = [...rows.querySelectorAll('.row')];
function select(button) {
  for(const sibling of button.parentElement.children) sibling.setAttribute('aria-pressed',String(sibling===button));
}
document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
  select(button);
  for(const link of articles) link.hidden = button.dataset.filter !== 'Semua' && button.dataset.filter !== link.dataset.topic;
  document.querySelector('.counter').textContent = String(articles.filter(a=>!a.hidden).length).padStart(2,'0');
});
document.querySelectorAll('[data-view]').forEach(button => button.onclick=()=>{select(button);rows.classList.toggle('grid',button.dataset.view==='Grid');});
const preview = document.querySelector('.preview');
for(const row of articles) {
 const title = row.querySelector('h3');
 title.onpointermove = e => {
   if(rows.classList.contains('grid') || !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
   preview.src=row.querySelector('img').src; preview.hidden=false;
   preview.style.left=Math.min(innerWidth-180,e.clientX+18)+'px';
   preview.style.top=Math.min(innerHeight-130,e.clientY+18)+'px';
 };
 title.onpointerleave=()=>preview.hidden=true;
}
