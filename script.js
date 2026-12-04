let score = 0;
let level = 1;
let speed = 2;

let selectedShape = "🎈";

let forbiddenColor = "";

const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange"
];

function openCustomize(){

    document.getElementById(
        "menu"
    ).style.display = "none";

    document.getElementById(
        "customizeMenu"
    ).style.display = "flex";
}

function goBack(){

    document.getElementById(
        "customizeMenu"
    ).style.display = "none";

    document.getElementById(
        "menu"
    ).style.display = "flex";
}

function selectShape(shape){

    selectedShape = shape;

    alert(shape + " selected!");
}

function startGame(){

    document.getElementById(
        "menu"
    ).style.display = "none";

    document.getElementById(
        "gameInfo"
    ).style.display = "block";

    chooseForbiddenColor();

    startSpawner();
}

function chooseForbiddenColor(){

    forbiddenColor =
        colors[Math.floor(
            Math.random() * colors.length
        )];

    document.getElementById(
        "colorBox"
    ).style.background =
        forbiddenColor;
}

function createBalloon(){

    const balloon =
        document.createElement("div");

    balloon.className = "balloon";

    const color =
    colors[Math.floor(
        Math.random() * colors.length
    )];

balloon.dataset.color = color;

balloon.innerHTML = selectedShape;

/* Give every balloon its own visible color */
balloon.style.color = color;

/* If using actual balloon shapes */
balloon.style.backgroundColor = color;

    balloon.style.left =
    Math.random() *
    (window.innerWidth - 100)
    + "px";

    x = Math.random() *
        (window.innerWidth - 100);

    validPosition = true;

    const balloons =
        document.querySelectorAll(".balloon");

    balloons.forEach(existing => {

        const existingX =
            parseFloat(existing.style.left);

        if (
            Math.abs(existingX - x) < 180
        ) {
            validPosition = false;
        }
    });
}

balloon.style.left = x + "px";

    let y =
        window.innerHeight;

    balloon.style.top =
        y + "px";

    document.body.appendChild(
        balloon
    );

    balloon.onclick = () => {

        const balloons =
            document.querySelectorAll(
                ".balloon"
            );

        let gameOver = false;

        balloons.forEach(other => {

            const rect1 =
                balloon.getBoundingClientRect();

            const rect2 =
                other.getBoundingClientRect();

            const distance =
                Math.sqrt(
                    Math.pow(
                        rect1.left - rect2.left,
                        2
                    )
                    +
                    Math.pow(
                        rect1.top - rect2.top,
                        2
                    )
                );

            if(distance < 120){

                const balloonColor =
                    other.dataset.color;

                if(
                    balloonColor ===
                    forbiddenColor
                ){
                    gameOver = true;
                    return;
                }

                if(other.parentNode){

                    score++;

                    other.classList.add(
                        "pop"
                    );

                    setTimeout(() => {
                        other.remove();
                    }, 200);
                }
            }
        });

        if(gameOver){

            alert(
                "GAME OVER! You popped the forbidden color!"
            );

            location.reload();

            return;
        }

        document.getElementById(
            "score"
        ).textContent = score;

        if(
            score >= level * 15
        ){

            level++;

            speed += 0.5;

            document.getElementById(
                "level"
            ).textContent = level;

            chooseForbiddenColor();
        }
    };

    const move =
        setInterval(() => {

            y -= speed;

            balloon.style.top =
                y + "px";

            if(y < -100){

                clearInterval(move);

                balloon.remove();
            }

        }, 20);
}

function startSpawner(){

    setInterval(() => {

        let amount =
            Math.min(
                level + 1,
                10
            );

        for(
            let i = 0;
            i < amount;
            i++
        ){
            createBalloon();
        }

    }, 1200);
}
