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

/* Carrossel principal: primeira imagem com piscina de condomínio */
const heroSlides=[
  "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=2000&q=90",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2000&q=90"
];
const hero=document.querySelector(".hero");
const heroDots=[...document.querySelectorAll(".heroDot")];
const prev=document.getElementById("heroPrev");
const next=document.getElementById("heroNext");
let heroIndex=0;
let autoPlay;
function showHeroSlide(index){
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  hero.style.setProperty("--hero-image",`url("${heroSlides[heroIndex]}")`);
  heroDots.forEach((dot,i)=>dot.classList.toggle("active",i===heroIndex));
}
function startAutoPlay(){
  clearInterval(autoPlay);
  autoPlay=setInterval(()=>showHeroSlide(heroIndex+1),5500);
}
prev.addEventListener("click",()=>{showHeroSlide(heroIndex-1);startAutoPlay();});
next.addEventListener("click",()=>{showHeroSlide(heroIndex+1);startAutoPlay();});
heroDots.forEach(dot=>dot.addEventListener("click",()=>{
  showHeroSlide(Number(dot.dataset.slide));startAutoPlay();
}));
hero.addEventListener("mouseenter",()=>clearInterval(autoPlay));
hero.addEventListener("mouseleave",startAutoPlay);
let touchStartX=0;
hero.addEventListener("touchstart",event=>{touchStartX=event.changedTouches[0].clientX;},{passive:true});
hero.addEventListener("touchend",event=>{
  const delta=event.changedTouches[0].clientX-touchStartX;
  if(Math.abs(delta)>45){showHeroSlide(heroIndex+(delta<0?1:-1));startAutoPlay();}
},{passive:true});
showHeroSlide(0);
startAutoPlay();
