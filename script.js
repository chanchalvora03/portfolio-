document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  const target=btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(item=>{const current=item===btn;item.classList.toggle('active',current);item.setAttribute('aria-pressed',String(current));});
  document.querySelectorAll('.project').forEach(card=>{card.hidden=target!=='all'&&!card.dataset.category.split(' ').includes(target);});
}));
const menu=document.querySelector('.menu'), links=document.querySelector('.navlinks');
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
