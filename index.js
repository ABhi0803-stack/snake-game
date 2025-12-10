const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startgameModal = document.querySelector(".start-game");
const gameoverModal = document.querySelector(".game-over");
const restartbutton = document.querySelector(".btn-restart");

const highscoreElement = document.querySelector("#high_score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highscore = localStorage.getItem("highscore") || 0;
let score = 0;
let time = `00:00`;

highscoreElement.innerText = highscore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};

const blocksarr = [];
let snake = [{ x: 1, y: 4 }];
let direction = "left";

// RENDER BLOCKS
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocksarr[`${row}-${col}`] = block;
    }
}

function changeDirection(newDir) {
    if (
        (direction === "up" && newDir === "down") ||
        (direction === "down" && newDir === "up") ||
        (direction === "left" && newDir === "right") ||
        (direction === "right" && newDir === "left")
    ) return;

    direction = newDir;
}

function render() {
    blocksarr[`${food.x}-${food.y}`].classList.add("food");

    let head;

    if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
    else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
    else if (direction === "down") head = { x: snake[0].x + 1, y: snake[0].y };
    else if (direction === "up") head = { x: snake[0].x - 1, y: snake[0].y };

    // wall collision
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId);
        modal.style.display = "flex";
        startgameModal.style.display = "none";
        gameoverModal.style.display = "flex";
        return;
    }

    // food
    if (head.x === food.x && head.y === food.y) {
        blocksarr[`${food.x}-${food.y}`].classList.remove("food");

        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };

        score++;
        scoreElement.innerText = score;

        if (score > highscore) {
            highscore = score;
            localStorage.setItem("highscore", highscore);
        }

        snake.unshift(head);
    } else {
        snake.unshift(head);
        snake.pop();
    }

    // update board
    document.querySelectorAll(".fill").forEach(el => el.classList.remove("fill"));
    snake.forEach(seg => blocksarr[`${seg.x}-${seg.y}`].classList.add("fill"));
}

// START
startButton.addEventListener("click", startGame);

function startGame() {
    modal.style.display = "none";

    intervalId = setInterval(render, 500);

    timerIntervalId = setInterval(() => {
        let [m, s] = time.split(":").map(Number);
        s++;
        if (s === 60) { m++; s = 0; }
        time = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        timeElement.innerText = time;
    }, 1000);
}

// RESTART
restartbutton.addEventListener("click", () => {
    clearInterval(intervalId);
    clearInterval(timerIntervalId);

    snake.forEach(seg => blocksarr[`${seg.x}-${seg.y}`].classList.remove("fill"));
    blocksarr[`${food.x}-${food.y}`].classList.remove("food");

    score = 0;
    time = "00:00";

    snake = [{ x: 1, y: 4 }];
    direction = "down";

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highscoreElement.innerText = highscore;

    startGame();
});

// KEYBOARD CONTROL
addEventListener("keydown", e => {
    if (e.key === "ArrowUp") changeDirection("up");
    if (e.key === "ArrowDown") changeDirection("down");
    if (e.key === "ArrowLeft") changeDirection("left");
    if (e.key === "ArrowRight") changeDirection("right");
});

// MOBILE BUTTONS
document.getElementById("up").onclick = () => changeDirection("up");
document.getElementById("down").onclick = () => changeDirection("down");
document.getElementById("left").onclick = () => changeDirection("left");
document.getElementById("right").onclick = () => changeDirection("right");
