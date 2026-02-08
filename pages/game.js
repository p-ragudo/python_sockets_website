const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("game-score");
const overlay = document.getElementById("overlay");
const statusText = document.getElementById("status-text");

// Game Constants
const GRAVITY = 0.25;
const JUMP = -4.5;
const PIPE_SPEED = 2;
const PIPE_SPAWN_RATE = 100;

let bird = { x: 50, y: 250, velocity: 0, radius: 12 };
let pipes = [];
let score = 0;
let frameCount = 0;
let isGameOver = false;
let isStarted = false;

function drawBird() {
    ctx.fillStyle = "#00d2ff"; // Your --accent
    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Add a slight glow effect
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#00d2ff";
    
    // Eye
    ctx.fillStyle = "#fff";
    ctx.fillRect(bird.x + 4, bird.y - 4, 4, 4);
    ctx.shadowBlur = 0; // Reset shadow for other elements
}

function update() {
    if (!isStarted || isGameOver) return;

    bird.velocity += GRAVITY;
    bird.y += bird.velocity;

    if (frameCount % PIPE_SPAWN_RATE === 0) {
        let gap = 160;
        let minHeight = 50;
        let height = Math.random() * (canvas.height - gap - minHeight * 2) + minHeight;
        pipes.push({ x: canvas.width, top: height, bottom: height + gap });
    }

    pipes.forEach((pipe, index) => {
        pipe.x -= PIPE_SPEED;

        if (bird.x + bird.radius > pipe.x && bird.x - bird.radius < pipe.x + 50) {
            if (bird.y - bird.radius < pipe.top || bird.y + bird.radius > pipe.bottom) {
                gameOver();
            }
        }

        if (pipe.x === 0) {
            score++;
            scoreEl.innerText = score;
        }

        if (pipe.x + 50 < 0) pipes.splice(index, 1);
    });

    if (bird.y + bird.radius > canvas.height || bird.y - bird.radius < 0) gameOver();
    frameCount++;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Pipes with your --card color
    ctx.fillStyle = "#161b2a";
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, 50, pipe.top);
        ctx.fillRect(pipe.x, pipe.bottom, 50, canvas.height - pipe.bottom);
        ctx.strokeStyle = "rgba(0, 210, 255, 0.3)";
        ctx.strokeRect(pipe.x, 0, 50, pipe.top);
        ctx.strokeRect(pipe.x, pipe.bottom, 50, canvas.height - pipe.bottom);
    });

    drawBird();
}

function gameOver() {
    isGameOver = true;
    statusText.innerText = "GAME OVER";
    // Show the card again on death
    overlay.classList.remove("hidden");
}

function reset() {
    bird = { x: 50, y: 250, velocity: 0, radius: 12 };
    pipes = [];
    score = 0;
    scoreEl.innerText = "0";
    isGameOver = false;
    isStarted = true;
    
    // Hide the large card when game starts
    overlay.classList.add("hidden");
}

// THE CLICK HANDLER
canvas.addEventListener("mousedown", (e) => {
    if (!isStarted || isGameOver) {
        reset();
    } else {
        bird.velocity = JUMP;
    }
});

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}
loop();