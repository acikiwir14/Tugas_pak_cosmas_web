document.querySelectorAll('.flip').forEach(card=>{
 const summary=card.querySelector('summary');
 const label=summary.textContent;
 card.addEventListener('toggle',()=>{summary.textContent=card.open?label+' · Tutup':label;});
});
