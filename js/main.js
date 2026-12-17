document.documentElement.classList.add('js');
const root = document.documentElement;
const mode = document.querySelector('.mode');
function setMode(dark) {
  root.dataset.mode = dark ? 'gelap' : 'terang';
  mode.setAttribute('aria-pressed', String(dark));
}
let dark = matchMedia('(prefers-color-scheme:dark)').matches;
try { dark = (localStorage.getItem('mode') || (dark ? 'gelap' : 'terang')) === 'gelap'; } catch {}
setMode(dark);
mode.onclick = () => {
  setMode(root.dataset.mode !== 'gelap');
  try { localStorage.setItem('mode', root.dataset.mode); } catch {}
};
const clock = document.querySelector('.clock');
function tick() { clock.textContent = new Date().toLocaleTimeString('id-ID',{hour12:false}).replaceAll('.', ':'); }
tick();
setInterval(tick, 1000);
document.querySelectorAll('section.panel').forEach(section => {
  const dialog = document.createElement('dialog');
  dialog.id = section.id;
  dialog.className = 'panel';
  dialog.setAttribute('aria-labelledby', section.id+'-title');
  dialog.append(...section.childNodes);
  section.replaceWith(dialog);
  document.querySelector('a[href="#'+dialog.id+'"]').onclick = e => {e.preventDefault(); dialog.showModal();};
  dialog.querySelector('button').onclick = () => dialog.close();
});
const progress = document.querySelector('.progress');
if (progress) {
  const update = () => {progress.style.width = (100 * scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%';};
  addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update();
}
async function copyText(text,button) {
  try { await navigator.clipboard.writeText(text); button.textContent = 'Tersalin'; }
  catch {const area = document.createElement('textarea'); area.value=text; button.after(area); area.select(); const ok=document.execCommand('copy'); if(ok) area.remove();button.textContent=ok?'Tersalin':'Pilih teks dan salin';}
}
document.querySelectorAll('pre').forEach(pre => {
 const btn = document.createElement('button'); btn.className='action'; btn.textContent='Salin prompt';
 btn.onclick=()=>copyText(pre.textContent,btn); pre.after(btn);
});
