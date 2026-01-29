document.getElementById('year').textContent=new Date().getFullYear();
const sections=document.querySelectorAll('section');
window.addEventListener('scroll',()=>{sections.forEach(sec=>{const rect=sec.getBoundingClientRect();if(rect.top<window.innerHeight-100)sec.classList.add('visible');});});
function toggleMenu(){document.querySelector('nav.menu').classList.toggle('open');}

document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('nav a').forEach(a=>a.classList.remove('active'));
  document.querySelector('nav a[href="#home"]').classList.add('active');
  document.getElementById('exploreBtn').addEventListener('click',()=>{
    document.getElementById('departments').scrollIntoView({behavior:'smooth'});
  });

  document.getElementById('contactForm').addEventListener('submit',(e)=>{
    e.preventDefault();
    const name=document.querySelector('#contactForm input[type=text]').value;
    const email=document.querySelector('#contactForm input[type=email]').value;
    const message=document.querySelector('#contactForm textarea').value;

    const newCard=document.createElement('div');
    newCard.className='card';
    newCard.innerHTML=`<strong>${name}</strong><br>${email}<br>${message}`;
    document.getElementById('departmentContainer').appendChild(newCard);

    document.getElementById('departments').scrollIntoView({behavior:'smooth'});
    document.getElementById('contactForm').reset();
  });
});
