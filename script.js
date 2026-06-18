/* =====================================
   TYPING EFFECT
===================================== */

const text = "Happy Birthday My Cutie Pie Akshuu Baal ❤️";

let index = 0;

function typeText() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 120);

    }

}

window.onload = () => {

    typeText();

};

/* =====================================
   COUNTDOWN
===================================== */

const birthday = new Date("June 29, 2026 00:00:00");

function updateCountdown() {

    const now = new Date();

    const difference = birthday - now;

    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "🎂 It's Akshada's Birthday Today! 🎂";

        return;
    }

    const days =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor(
            (difference % (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (difference % (1000 * 60 * 60))
            /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            (difference % (1000 * 60))
            /
            1000
        );

    document.getElementById("countdown").innerHTML =
        `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes ❤️ ${seconds} Seconds`;

}

setInterval(updateCountdown, 1000);

updateCountdown();

/* =====================================
   FLOATING HEARTS
===================================== */

const heartsContainer =
document.getElementById("hearts-container");

function createHeart() {

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 300);

/* =====================================
   CONFETTI
===================================== */

function createConfetti() {

    for (let i = 0; i < 180; i++) {

        const confetti =
        document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.width = "10px";

        confetti.style.height = "10px";

        confetti.style.borderRadius = "50%";

        confetti.style.background =
            `hsl(${Math.random() * 360},
            100%,50%)`;

        confetti.style.zIndex = "9999";

        confetti.style.pointerEvents = "none";

        confetti.style.transition =
            "transform 5s linear";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.style.transform =
                `translateY(120vh)
                 rotate(${Math.random()*720}deg)`;

        }, 50);

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}

/* =====================================
   OPEN GIFT
===================================== */

function openGift() {

    document
        .getElementById("giftMessage")
        .classList.remove("hidden");

    createConfetti();

    document
        .getElementById("giftMessage")
        .scrollIntoView({
            behavior: "smooth"
        });

}

/* =====================================
   SCROLL REVEAL
===================================== */

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform =
                "translateY(0px)";

        }

    });

}, {
    threshold: 0.2
});

document
.querySelectorAll(
".timeline-item, .card, .gallery img, .letter"
)
.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(60px)";

    element.style.transition =
        "all 1s ease";

    observer.observe(element);

});
function blowCandles(){

document.getElementById("flame1").style.display = "none";
document.getElementById("flame2").style.display = "none";
document.getElementById("flame3").style.display = "none";

createConfetti();

document
.getElementById("wishMessage")
.classList
.remove("hidden");

}