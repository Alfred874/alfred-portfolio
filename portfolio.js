

// ================================
// LOADER
// ================================

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ================================
// FADE ELEMENTS ON SCROLL
// ================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".hidden").forEach((el) => {
    observer.observe(el);
});

// ================================
// CURSOR GLOW
// ================================

const cursor = document.createElement("div");

cursor.className = "cursor";

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

// ================================
// MAGNETIC BUTTON EFFECT
// ================================

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;

        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.05)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translate(0px,0px) scale(1)";

    });

});

// ================================
// PARTICLE BACKGROUND
// ================================

const canvas = document.createElement("canvas");

canvas.id = "particles";

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let width;
let height;

function resize() {

    width = canvas.width = window.innerWidth;

    height = canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);

const particles = [];

for (let i = 0; i < 120; i++) {

    particles.push({

        x: Math.random() * width,

        y: Math.random() * height,

        r: Math.random() * 2 + 1,

        dx: (Math.random() - 0.5) * 0.3,

        dy: (Math.random() - 0.5) * 0.3

    });

}

function animate() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {

        p.x += p.dx;

        p.y += p.dy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        ctx.fillStyle = "rgba(255,215,0,0.5)";

        ctx.fill();

    });

    requestAnimationFrame(animate);

}

animate();

// ================================
// PROJECT CARD ANIMATION
// ================================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY =
            (x / rect.width - 0.5) * 12;

        const rotateX =
            -(y / rect.height - 0.5) * 12;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.03)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});

// ================================
// TYPEWRITER EFFECT
// ================================

const title = document.querySelector(".title");

if (title) {

    const text = title.textContent;

    title.textContent = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            title.textContent += text.charAt(i);

            i++;

            setTimeout(typing, 120);

        }

    }

    typing();

}

// ================================
// SMOOTH SCROLL
// ================================

document.querySelectorAll("a[href^='#']").forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});

---

Add these styles to the bottom of "style.css"

.cursor{

position:fixed;

width:18px;

height:18px;

background:#FFD700;

border-radius:50%;

pointer-events:none;

transform:translate(-50%,-50%);

box-shadow:0 0 30px #FFD700;

z-index:9999;

}

#particles{

position:fixed;

top:0;

left:0;

width:100%;

height:100%;

z-index:-1;

}

.hidden{

opacity:0;

transform:translateY(80px);

transition:1s;

}

.show{

opacity:1;

transform:translateY(0);

}

body{

scroll-behavior:smooth;

}

.card{

transition:.5s;

transform-style:preserve-3d;

backdrop-filter:blur(15px);

}

button{

transition:.3s;

}

.loaded{

animation:fadeIn 1s ease;

}

@keyframes fadeIn{

from{

opacity:0;

}

to{

opacity:1;

}

}