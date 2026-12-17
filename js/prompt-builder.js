const fields = [...document.querySelectorAll('#builder textarea')];
const result = document.querySelector('#hasil');
const copy = document.querySelector('#salin');
function compose() {
 result.textContent=fields.filter(f=>f.value.trim()).map(f=>f.dataset.label+' — '+f.value.trim()).join('\n');
 copy.disabled=!result.textContent;copy.textContent='Salin prompt';
}
fields.forEach(f=>f.addEventListener('input',compose));copy.onclick=()=>copyText(result.textContent,copy);compose();
