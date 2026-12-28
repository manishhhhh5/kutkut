
function startWebsite() {

    document.getElementById("welcome").style.display = "none";

    document.getElementById("main").classList.remove("hidden");

    const music = document.getElementById("music");

    music.play().catch(error => {
        console.log("Music playback was blocked:", error);
    });

    window.scrollTo(0, 0);

}


// Blow Candles

function blowCandles() {

    document.getElementById("candles").innerHTML = "";

    document.getElementById("wish").innerText =
        "Your wish is on its way! ♡";

    document.getElementById("blowButton").style.display = "none";

    createConfetti();

}


// Open Letter

function openLetter() {

    document.getElementById("letter").classList.toggle("hidden");

}


// Final Surprise

function finalSurprise() {

    document.getElementById("finalMessage").classList.remove("hidden");

    createConfetti();

    document.getElementById("finalMessage").scrollIntoView({
        behavior: "smooth"
    });

}


// Floating Hearts

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["♡", "♥", "✦", "✨"][Math.floor(Math.random() * 4)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 600);


// Confetti

function createConfetti() {

    for (let i = 0; i < 60; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = ["🎉", "💗", "✨", "🎊"][Math.floor(Math.random() * 4)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "25px";
        confetti.style.zIndex = "100";

        document.body.appendChild(confetti);

        const animation = confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: `translateY(100vh) rotate(720deg)`, opacity: 0 }
            ],
            {
                duration: 2000 + Math.random() * 2000,
                easing: "ease-out"
            }
        );

        animation.onfinish = () => confetti.remove();

    }

}
