const products=[
{id:1,name:"طقم سكراب لافندر",price:350,img:"images/product-1.jpg",desc:"طقم طبي عملي ومريح بلون لافندر أنيق."},
{id:2,name:"جاكيت طبي أبيض",price:550,img:"images/product-2.jpg",desc:"جاكيت طبي أبيض بتفاصيل أنيقة."},
{id:3,name:"طقم سكراب فوشيا",price:600,img:"images/product-3.jpg",desc:"ستايل فوشيا جريء ومميز ليومك."},
{id:4,name:"طقم سكراب وردي ناعم",price:600,img:"images/product-4.jpg",desc:"لون وردي ناعم مع تفاصيل أنثوية."},
{id:5,name:"طقم سكراب هيلو كيتي",price:900,img:"images/product-5.jpg",desc:"ستايل مرح ومميز لمحبي التفاصيل الملونة."}
];
const sizes=["XS","S","M","L","XL","2XL","3XL","4XL","5XL"];
const grid=document.getElementById("productsGrid");
grid.innerHTML=products.map(p=>`
<article class="product" onclick="openProduct(${p.id})">
<div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="heart">♡</span></div>
<div class="product-info"><h3>${p.name}</h3><div class="product-price">${p.price} EGP</div>
<div class="sizes-line">جميع المقاسات</div><div class="mini-sizes">${sizes.map(s=>`<span>${s}</span>`).join("")}</div>
<span class="order-mini">اطلبي عبر واتساب ◔</span></div></article>`).join("");

let currentProduct=null,selectedSize="M";
function openProduct(id){
currentProduct=products.find(p=>p.id===id);
document.getElementById("modalImg").src=currentProduct.img;
document.getElementById("modalName").textContent=currentProduct.name;
document.getElementById("modalPrice").textContent=currentProduct.price+" EGP";
document.getElementById("modalSizes").innerHTML=sizes.map(s=>`<button class="${s===selectedSize?"active":""}" onclick="selectSize('${s}')">${s}</button>`).join("");
document.getElementById("modalOrder").onclick=orderProduct;
document.getElementById("modal").classList.add("show");
}
function selectSize(s){selectedSize=s;document.querySelectorAll(".modal-sizes button").forEach(b=>b.classList.toggle("active",b.textContent===s))}
function closeModal(){document.getElementById("modal").classList.remove("show")}
function orderProduct(){
const text=`مرحباً Barbie Scrub ♡\nأريد طلب: ${currentProduct.name}\nالسعر: ${currentProduct.price} EGP\nالمقاس: ${selectedSize}\nأريد معرفة تفاصيل الطلب والتوصيل.`;
window.open("https://wa.me/201208385229?text="+encodeURIComponent(text),"_blank");
}
function openWhatsApp(text){window.open("https://wa.me/201208385229?text="+encodeURIComponent(text),"_blank")}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});


// Premium motion: reveal cards as they enter the viewport.
const motionObserver=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');motionObserver.unobserve(entry.target)}})
},{threshold:.14});
document.querySelectorAll('.product,.why-grid>div,.size-guide,.whatsapp-banner').forEach(el=>motionObserver.observe(el));

// Subtle cursor glow + hero parallax on desktop.
let raf=0;
document.addEventListener('pointermove',(e)=>{
  if(window.innerWidth<900) return;
  document.documentElement.style.setProperty('--mx',e.clientX+'px');
  document.documentElement.style.setProperty('--my',e.clientY+'px');
  if(raf) return;
  raf=requestAnimationFrame(()=>{
    const hero=document.querySelector('.hero-visual');
    if(hero){
      const x=(e.clientX/window.innerWidth-.5)*12;
      const y=(e.clientY/window.innerHeight-.5)*10;
      hero.style.transform=`translate3d(${x}px,${y}px,0)`;
    }
    raf=0;
  });
});
window.addEventListener('scroll',()=>{
  const y=window.scrollY;
  const orb=document.querySelector('.pink-orb');
  if(orb && window.innerWidth>900) orb.style.transform=`translateY(${Math.min(y*.035,18)}px) scale(${1+Math.min(y*.00003,.035)})`;
},{passive:true});
