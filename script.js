setInterval(()=>{

document.getElementById("clock").innerHTML=
new Date().toLocaleTimeString();

},1000);
/* =====================================
   DAILY BLOG WEBSITE - SCRIPT.JS
   Chandan Kumar Behera
===================================== */

/* LOADER */

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if(loader){
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 700);
    }
});


/* TYPING ANIMATION */

const typingElement = document.getElementById("typing");

const text =
"Welcome To Chandan Kumar Behera Daily Blog Website";

let index = 0;

function typingEffect() {

    if(typingElement && index < text.length){

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect, 80);

    }

}

typingEffect();


/* AUDIO PLAYER */

function playAudio(){

    const audio = document.getElementById("audio");

    if(audio){

        audio.play();

    }

}

function pauseAudio(){

    const audio = document.getElementById("audio");

    if(audio){

        audio.pause();

    }

}


/* VISITOR COUNTER */

let visitors =
localStorage.getItem("visitorCount") || 0;

visitors++;

localStorage.setItem(
"visitorCount",
visitors
);

const visitorBox =
document.getElementById("visitor");

if(visitorBox){

    visitorBox.innerHTML = visitors;

}


/* DARK MODE */

const darkBtn =
document.getElementById("darkModeBtn");

if(darkBtn){

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if(
            document.body.classList.contains("dark-mode")
        ){

            localStorage.setItem(
            "theme",
            "dark"
            );

        }
        else{

            localStorage.setItem(
            "theme",
            "light"
            );

        }

    });

}

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

}


/* SCROLL TO TOP */

const topButton =
document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if(topButton){

        if(window.scrollY > 300){

            topButton.style.display = "flex";

        }
        else{

            topButton.style.display = "none";

        }

    }

});

if(topButton){

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}


/* READING PROGRESS BAR */

const progressBar =
document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    if(progressBar){

        const scrollTop =
        document.documentElement.scrollTop;

        const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

        const progress =
        (scrollTop / height) * 100;

        progressBar.style.width =
        progress + "%";

    }

});


/* SEARCH BLOG */

const searchInput =
document.getElementById("searchBlog");

if(searchInput){

    searchInput.addEventListener("keyup", () => {

        const filter =
        searchInput.value.toLowerCase();

        const blogs =
        document.querySelectorAll(".blog-card");

        blogs.forEach(blog => {

            const text =
            blog.innerText.toLowerCase();

            if(text.includes(filter)){

                blog.style.display = "block";

            }
            else{

                blog.style.display = "none";

            }

        });

    });

}


/* BLOG LIKE SYSTEM */

const likeButtons =
document.querySelectorAll(".like-btn");

likeButtons.forEach((btn,index)=>{

    let likes =
    localStorage.getItem(
    "likes"+index
    ) || 0;

    btn.innerHTML =
    "❤️ " + likes;

    btn.addEventListener("click",()=>{

        likes++;

        localStorage.setItem(
        "likes"+index,
        likes
        );

        btn.innerHTML =
        "❤️ " + likes;

    });

});


/* COUNTER ANIMATION */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(
            current + increment
            );

            setTimeout(
            updateCounter,
            20
            );

        }
        else{

            counter.innerText =
            target;

        }

    };

    updateCounter();

});


/* REVEAL ANIMATION */

const reveals =
document.querySelectorAll(
".card,.blog-card,.about,.audio-box"
);

function revealOnScroll(){

    reveals.forEach(item=>{

        const windowHeight =
        window.innerHeight;

        const revealTop =
        item.getBoundingClientRect().top;

        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            item.style.opacity = "1";

            item.style.transform =
            "translateY(0px)";

        }

    });

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();


/* SOCIAL BUTTON SOUND */

const clickSound =
new Audio("audio/click.mp3");

const socialButtons =
document.querySelectorAll(
".youtube,.instagram"
);

socialButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        clickSound.play();

    });

});


/* NEWSLETTER SUBSCRIBE */

function subscribeNewsletter(){

    const email =
    document.getElementById(
    "newsletterEmail"
    );

    if(email){

        if(email.value.trim() === ""){

            alert(
            "Please enter email."
            );

        }
        else{

            alert(
            "Thank You For Subscribing!"
            );

            email.value = "";

        }

    }

}


/* CONTACT FORM */

const contactForm =
document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener(
    "submit",
    (e)=>{

        e.preventDefault();

        alert(
        "Message Sent Successfully!"
        );

        contactForm.reset();

    });

}


/* CURRENT YEAR */

const year =
document.getElementById("year");

if(year){

    year.innerHTML =
    new Date().getFullYear();

}


/* PARTICLE EFFECT (Simple) */

const canvas =
document.getElementById("particleCanvas");

if(canvas){

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let particles = [];

for(let i=0;i<80;i++){

    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*3,

        dx:(Math.random()-0.5),

        dy:(Math.random()-0.5)

    });

}

function animateParticles(){

    ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
    );

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.arc(
        p.x,
        p.y,
        p.r,
        0,
        Math.PI*2
        );

        ctx.fillStyle =
        "rgba(56,189,248,0.8)";

        ctx.fill();

        p.x += p.dx;

        p.y += p.dy;

        if(
        p.x < 0 ||
        p.x > canvas.width
        ) p.dx *= -1;

        if(
        p.y < 0 ||
        p.y > canvas.height
        ) p.dy *= -1;

    });

    requestAnimationFrame(
    animateParticles
    );

}

animateParticles();

}


/* PAGE READY */

console.log(
"Daily Blog Website Loaded Successfully"
);