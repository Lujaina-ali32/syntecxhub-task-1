
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', ()=>{
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link=>{
  link.addEventListener('click',()=>{
    navLinks.classList.remove('active');
  });
});
const glow = document.querySelector('.cursor-glow');

window.addEventListener('mousemove',(e)=>{
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', ()=>{
  reveals.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add('active');
    }
  });
});

