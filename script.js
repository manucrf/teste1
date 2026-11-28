const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();

/* Navegação do carrossel principal */
const heroSlides=[
  "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2000&q=90"
];
const hero=document.querySelector(".hero");
const heroDots=[...document.querySelectorAll(".heroDot")];
let heroIndex=0;
function showHeroSlide(index){
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  hero.style.setProperty("--hero-image",`url("${heroSlides[heroIndex]}")`);
  heroDots.forEach((dot,i)=>dot.classList.toggle("active",i===heroIndex));
}
document.getElementById("heroPrev").addEventListener("click",()=>showHeroSlide(heroIndex-1));
document.getElementById("heroNext").addEventListener("click",()=>showHeroSlide(heroIndex+1));
heroDots.forEach(dot=>dot.addEventListener("click",()=>showHeroSlide(Number(dot.dataset.slide))));
showHeroSlide(0);
