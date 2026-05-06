window.onload = function () {

    const canvas = document.getElementById("lienzo");
    const ctx = canvas.getContext("2d");

    const size = 10;

    let gameRunning = true;
    let started = false;
    let paused = false;

    let score = 0;

    const imgBody = new Image();
    imgBody.src = "imgs-serpiente/body.png";

    const imgFruit = new Image();
    imgFruit.src = "imgs-serpiente/fruit.png";

    const imgWall = new Image();
    imgWall.src = "imgs-serpiente/wall.png";

    const pauseIcon = document.getElementById("pauseIcon");
    const playIcon = document.getElementById("playIcon");

    let snake = [
        { x: 200, y: 150 },
        { x: 190, y: 150 },
        { x: 180, y: 150 }
    ];

    let dx = 10;
    let dy = 0;

    let food = randomFood();

    let walls = [];
    createWalls();

    let loop = null;


    function startLoop() {
        loop = setInterval(update, 150);
    }

    startLoop();


    document.addEventListener("keydown", function (e) {

        if (e.ctrlKey && e.key.toLowerCase() === "p") {
            e.preventDefault();
            togglePause();
            return;
        }

        if (paused) return;

        started = true;

        if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -10; }
        if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = 10; }
        if (e.key === "ArrowLeft" && dx === 0) { dx = -10; dy = 0; }
        if (e.key === "ArrowRight" && dx === 0) { dx = 10; dy = 0; }
    });

    function togglePause() {

    if (!gameRunning) return;

    paused = !paused;

    if (paused) {

        clearInterval(loop);
        pauseIcon.style.display = "block";
        playIcon.style.display = "none";

    }
    else {

        pauseIcon.style.display = "none";

        playIcon.style.display = "block";
        playIcon.style.opacity = "1";
        startLoop();
        setTimeout(() => {
            playIcon.classList.add("fade-out");

            setTimeout(() => {
                playIcon.style.display = "none";
            }, 1000);

        });
    }
}

    function randomFood() {
        return {
            x: Math.floor(Math.random() * 49) * 10,
            y: Math.floor(Math.random() * 29) * 10
        };
    }

    function createWalls() {

        walls = [];

        for (let i = 0; i < 3; i++) {
            walls.push({
                x: Math.random() * 480,
                y: Math.random() * 280,
                vx: (Math.random() * 2 - 1) * 10,
                vy: (Math.random() * 2 - 1) * 10
            });
        }
    }

    function moveSnake() {

        let head = {
            x: snake[0].x + dx,
            y: snake[0].y + dy
        };

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            food = randomFood();
            score++;
        } else {
            snake.pop();
        }
    }

    function moveWalls() {

        for (let w of walls) {

            w.x += w.vx;
            w.y += w.vy;

            if (Math.random() < 0.05) {
                w.vx = (Math.random() * 2 - 1) * 10;
                w.vy = (Math.random() * 2 - 1) * 10;
            }

            if (w.x < 0 || w.x > 490) w.vx *= -1;
            if (w.y < 0 || w.y > 290) w.vy *= -1;

            if (w.x < 0) w.x = 0;
            if (w.x > 490) w.x = 490;
            if (w.y < 0) w.y = 0;
            if (w.y > 290) w.y = 290;
        }
    }

    function collision() {

        let head = snake[0];

        for (let w of walls) {
            if (
                head.x < w.x + size &&
                head.x + size > w.x &&
                head.y < w.y + size &&
                head.y + size > w.y
            ) {
                return true;
            }
        }

        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                return true;
            }
        }

        return false;
    }

    function draw() {

        let gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, "#0000ff");
        gradient.addColorStop(1, "#000000");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 500, 300);

        ctx.fillStyle = "#14ACE9";
        ctx.font = "12px Acknowledgement";
        ctx.fillText("Score: " + score, 10, 20);

        ctx.drawImage(imgFruit, food.x, food.y, 10, 10);

        for (let s of snake) {
            ctx.drawImage(imgBody, s.x, s.y, 10, 10);
        }

        for (let w of walls) {
            ctx.drawImage(imgWall, w.x, w.y, 10, 10);
        }
    }

    function gameOver() {

        gameRunning = false;
        clearInterval(loop);

        ctx.fillStyle = "#14ACE9";
        ctx.font = "12px Acknowledgement";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", 250, 150);
    }

    function update() {

        if (!gameRunning) return;

        if (!started) {
            draw();
            return;
        }

        moveSnake();
        moveWalls();

        if (collision()) {
            gameOver();
            return;
        }

        draw();
    }
};