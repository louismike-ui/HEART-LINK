const heroSlides=[
{img:"photo-1534528741775-53994a69daeb",name:"Amara, 28",line:"Nairobi · Art · Travel"},
{img:"photo-1524504388940-b1c1722653e1",name:"Nia, 26",line:"Kisumu · Culture · Music"},
{img:"photo-1531123897727-8f129e1688ce",name:"Zuri, 30",line:"Nairobi · Business · Nature"},
{img:"photo-1517841905240-472988babdf9",name:"Maya, 29",line:"Mombasa · Fitness · Travel"},
{img:"photo-1544005313-94ddf0286df2",name:"Aisha, 31",line:"Nakuru · Reading · Nature"},
{img:"photo-1529139574466-a303027c1d8b",name:"Lena, 27",line:"Thika · Design · Coffee"}
];let slideIndex=0;function rotateHero(){const img=document.getElementById("heroPortrait");if(!img)return;img.style.opacity="0";setTimeout(()=>{slideIndex=(slideIndex+1)%heroSlides.length;const s=heroSlides[slideIndex];img.src=`https://images.unsplash.com/${s.img}?auto=format&fit=crop&w=900&q=85`;document.getElementById("portraitName").textContent=s.name;document.getElementById("portraitLine").textContent=s.line;img.style.opacity="1";},350);}if(document.getElementById("heroPortrait"))setInterval(rotateHero,3000);const menu=document.getElementById("menu"),nav=document.getElementById("nav");if(menu&&nav){menu.addEventListener("click",()=>nav.classList.toggle("open"));nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));}