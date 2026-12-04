let score = 0;
let level = 1;
let speed = 2;

function randomColor() {
    const colors = [
        "#ff4d4d",
        "#4d79ff",
        "#66ff66",
        "#ffff66",
        "#ff944d",
        "#cc66ff"
    ];

    return colors[Math.floor(Math.random() * colors.length)];
}

function createBalloon() {
    const balloon = document.createElement("div");
    balloon.className = "balloon";

    balloon.style.background = randomColor();
    balloon.style.left =
        Math.random() * (window.innerWidth - 80) + "px";

    let y = window.innerHeight;
    balloon.style.top = y + "px";

    document.body.appendChild(balloon);

    balloon.onclick = () => {
        score++;

        document.getElementById("score").textContent = score;

        balloon.classList.add("pop");

        setTimeout(() => balloon.remove(), 200);

        if (score % 10 === 0) {
            level++;
            speed += 0.5;

            document.getElementById("level").textContent = level;
        }
    };

    const move = setInterval(() => {
        y -= speed;
        balloon.style.top = y + "px";

        if (y < -100) {
            clearInterval(move);
            balloon.remove();
        }
    }, 20);
}

setInterval(() => {
    for (let i = 0; i < Math.min(level, 5); i++) {
        createBalloon();
    }
}, 1000);
