const text="B.Tech Graduate | Programmer | Tech Enthusiast";
let i=0;
function typing(){
  if(i<text.length){
    document.getElementById('typing').innerHTML+=text.charAt(i);
    i++;
    setTimeout(typing,50);
  }
}
typing();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')});
},{threshold:.2});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('nav a').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
  });
});
