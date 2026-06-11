/* ===========================
PAGE SWITCH
=========================== */

const pages = document.querySelectorAll(".page");

function showPage(pageNumber){

pages.forEach(page=>{
page.classList.remove("active");
});

document
.getElementById(`page${pageNumber}`)
.classList.add("active");

}

/* ===========================
KEYBOARD NAVIGATION
=========================== */

let currentPage = 1;

document.addEventListener("keydown",(e)=>{

if(e.key==="ArrowRight"){

if(currentPage<4){
currentPage++;
showPage(currentPage);
}

}

if(e.key==="ArrowLeft"){

if(currentPage>1){
currentPage--;
showPage(currentPage);
}

}

});

/* ===========================
SYNC BUTTON NAV
=========================== */

function showPage(pageNumber){

currentPage = pageNumber;

pages.forEach(page=>{
page.classList.remove("active");
});

document
.getElementById(`page${pageNumber}`)
.classList.add("active");

}

/* ===========================
GOLD PARTICLES
=========================== */

const particleContainer =
document.getElementById("particles");

function createParticle(){

const particle =
document.createElement("div");

particle.classList.add("particle");

const size =
Math.random()*4+1;

particle.style.width =
size+"px";

particle.style.height =
size+"px";

particle.style.left =
Math.random()*100+"vw";

particle.style.top =
"110vh";

particle.style.opacity =
Math.random();

particleContainer.appendChild(
particle
);

const duration =
Math.random()*8000+6000;

particle.animate(

[
{
transform:
`translateY(0px)`
},

{
transform:
`translateY(-120vh)`
}
],

{
duration:duration,
iterations:1
}

);

setTimeout(()=>{

particle.remove();

},duration);

}

/* ===========================
SPAWN PARTICLES
=========================== */

setInterval(()=>{

createParticle();

},120);

/* ===========================
GOLD GLOW PULSE
=========================== */

setInterval(()=>{

document
.querySelectorAll(".gold-btn")
.forEach(btn=>{

btn.animate(

[
{
boxShadow:
"0 0 5px #ffd978"
},

{
boxShadow:
"0 0 25px #ffd978"
},

{
boxShadow:
"0 0 5px #ffd978"
}

],

{
duration:2500
}

);

});

},2500);

/* ===========================
TWINKLE EFFECT
=========================== */

function createStar(){

const star =
document.createElement("div");

star.style.position="fixed";

star.style.width="2px";
star.style.height="2px";

star.style.borderRadius="50%";

star.style.background="#ffd978";

star.style.left=
Math.random()*100+"vw";

star.style.top=
Math.random()*100+"vh";

star.style.boxShadow=
"0 0 10px #ffd978";

star.style.pointerEvents=
"none";

star.style.zIndex="-1";

document.body.appendChild(star);

star.animate(

[
{
opacity:0
},
{
opacity:1
},
{
opacity:0
}
],

{
duration:
Math.random()*4000+3000,
iterations:Infinity
}

);

}

for(let i=0;i<80;i++){

createStar();

}

/* ===========================
AUTO REVEAL CARDS
=========================== */

const cards =
document.querySelectorAll(".card");

cards.forEach((card,index)=>{

card.style.opacity="0";

setTimeout(()=>{

card.style.transition="1s";

card.style.opacity="1";

},500+(index*250));

});

/* ===========================
WELCOME CINEMATIC
=========================== */

window.addEventListener("load",()=>{

document.body.animate(

[
{
opacity:0
},
{
opacity:1
}
],

{
duration:2000,
fill:"forwards"
}

);

});

/* ===========================
SMOOTH MOUSE LIGHT
=========================== */

const light =
document.createElement("div");

light.style.position="fixed";

light.style.width="300px";
light.style.height="300px";

light.style.borderRadius="50%";

light.style.background=
"radial-gradient(circle,#ffd97822,transparent)";

light.style.pointerEvents="none";

light.style.transform=
"translate(-50%,-50%)";

light.style.zIndex="1";

document.body.appendChild(light);

document.addEventListener("mousemove",(e)=>{

light.style.left=e.clientX+"px";
light.style.top=e.clientY+"px";

});

/* ===========================
RANDOM GOLD SPARKS
=========================== */

function spark(){

const spark =
document.createElement("div");

spark.style.position="fixed";

spark.style.width="3px";
spark.style.height="3px";

spark.style.borderRadius="50%";

spark.style.background="#ffd978";

spark.style.boxShadow=
"0 0 15px #ffd978";

spark.style.left=
Math.random()*100+"vw";

spark.style.top=
Math.random()*100+"vh";

spark.style.pointerEvents="none";

document.body.appendChild(spark);

spark.animate(

[
{
opacity:0,
transform:"scale(0)"
},
{
opacity:1,
transform:"scale(2)"
},
{
opacity:0,
transform:"scale(0)"
}
],

{
duration:2500
}

);

setTimeout(()=>{

spark.remove();

},2500);

}

setInterval(spark,500);

/* ===========================
END
=========================== */