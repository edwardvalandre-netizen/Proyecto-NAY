/*==========================================
PROYECTO NAY ❤️
==========================================*/

const startButton = document.getElementById("startButton");
const welcome = document.getElementById("welcome");
const story = document.getElementById("story");
const music = document.getElementById("music");
const counter = document.getElementById("counter");
//===========================
// INTRO CINEMÁTICA
//===========================

const slides = document.querySelectorAll(".intro-slide");
const intro = document.getElementById("cinematicIntro");

let current = 0;

function showSlides(){

    slides[current].classList.remove("active");

    current++;

    if(current < slides.length){

        slides[current].classList.add("active");

    }else{

        setTimeout(()=>{

            intro.style.opacity="0";

            setTimeout(()=>{

                intro.style.display="none";

            },1200);

        },1200);

        clearInterval(timer);

    }

}

const timer = setInterval(showSlides,3000);
// ==========================
// Comenzar experiencia
// ==========================

startButton.addEventListener("click", () => {

    music.volume = 0.35;

    music.play().catch(() => {
        console.log("El navegador bloqueó el autoplay.");
    });

    welcome.style.opacity = "0";

    setTimeout(() => {

        welcome.style.display = "none";

        story.classList.remove("hidden");

        document.body.style.overflowY = "auto";

        document.querySelector("#story").scrollIntoView({
            behavior: "smooth"
        });

    },700);

});

// ==========================
// CONTADOR
// ==========================

const startDate = new Date("2025-04-09T00:00:00");

function updateCounter(){

    const now = new Date();

    let diff = now - startDate;

    const seconds = Math.floor(diff/1000);

    const minutes = Math.floor(seconds/60);

    const hours = Math.floor(minutes/60);

    const days = Math.floor(hours/24);

    const months = Math.floor(days/30.44);

    const years = Math.floor(months/12);

    const remainMonths = months % 12;

    const remainDays = Math.floor(days - (months*30.44));

    counter.innerHTML = `

        <div>${years} año(s)</div>

        <div>${remainMonths} mes(es)</div>

        <div>${remainDays} día(s)</div>

    `;

}

updateCounter();

setInterval(updateCounter,60000);

// ==========================
// Corazones flotando
// ==========================

const hearts = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="absolute";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-50px";

    heart.style.fontSize=(18+Math.random()*25)+"px";

    heart.style.opacity=Math.random();

    heart.style.animation="floatHeart 8s linear forwards";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,700);

// ==========================
// Animaciones Scroll
// ==========================

const cards=document.querySelectorAll(".card,.photo,.glass");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

cards.forEach(card=>{

observer.observe(card);

});

// ==========================
// Mensaje Consola 😄
// ==========================

console.log("Edward ❤️ Nay");
console.log("Feliz Día de la Novia");

const letter=document.querySelector(".hiddenLetter");

window.addEventListener("scroll",()=>{

const y=window.scrollY;

const trigger=letter.offsetTop-450;

if(y>trigger){

letter.classList.add("visible");

}

});