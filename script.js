
(function(){
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('a.navlink').forEach(a=>{
    const href = (a.getAttribute('href')||'').toLowerCase();
    if(href === path) a.classList.add('active');
    if(path === '' && href === 'index.html') a.classList.add('active');
  });
  const main = document.querySelector('main');
  if(main){ main.classList.add('fade-in'); }
})();
