// ==============================
// Typing Animation
// ==============================

const words = [
    "Computer Science Student",
    "Frontend Developer",
    "Java Programmer",
    "Web Designer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;
        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();


// ==============================
// Dark / Light Mode
// ==============================

const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});


// ==============================
// Scroll Progress Bar
// ==============================

window.addEventListener("scroll", () => {

    let scrollTop = document.documentElement.scrollTop;

    let height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / height) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

});


// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.onclick = () => {

    if (menu.style.display === "flex") {

        menu.style.display = "none";

    } else {

        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.position = "absolute";
        menu.style.top = "80px";
        menu.style.right = "20px";
        menu.style.padding = "20px";
        menu.style.borderRadius = "15px";
        menu.style.background = "rgba(15,23,42,.95)";
        menu.style.gap = "20px";

    }

};


// ==============================
// Reveal Animation
// ==============================

const cards = document.querySelectorAll(".card,.box,.project-card,.skill");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = ".8s";

    observer.observe(card);

});
const aboutCards = document.querySelectorAll(".card,.stat");

const aboutObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(80px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

}

});

});

aboutCards.forEach(card=>aboutObserver.observe(card));
// ==============================
// UI Sound Effects (No Audio Files)
// ==============================

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type){

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if(type === "click"){
        osc.frequency.value = 600;
    }
    else if(type === "hover"){
        osc.frequency.value = 850;
    }
    else if(type === "success"){
        osc.frequency.value = 900;
        osc.frequency.exponentialRampToValueAtTime(
            1200,
            audioCtx.currentTime + 0.1
        );
    }

    osc.type = "sine";

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtx.currentTime + 0.12
    );

    osc.start();
    osc.stop(audioCtx.currentTime + 0.12);
}
document.querySelectorAll(".btn, .btn2, button").forEach(btn=>{
    btn.addEventListener("click",()=>{
        playSound("click");
    });
});
document.querySelectorAll(".card,.project-card,.box,.stat").forEach(card=>{
    card.addEventListener("mouseenter",()=>{
        playSound("hover");
    });
});
themeBtn.addEventListener("click",()=>{
    playSound("success");
});
const form = document.querySelector("form");
const toast = document.getElementById("toast");

form.addEventListener("submit", function(e){

    e.preventDefault();

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
        form.submit();
    }, 2000);

});