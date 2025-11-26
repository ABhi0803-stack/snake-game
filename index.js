const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startgameModal = document.querySelector(".start-game");
const gameoverModal =document.querySelector(".game-over");
const restartbutton = document.querySelector(".btn-restart");

const highscoreElement = document.querySelector("#high_score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highscore = localStorage.getItem("highscore") ||0
let score = 0;
let time = `00:00`;

highscoreElement.innerText = highscore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food= {x:Math.floor(Math.random()*rows),y: Math.floor(Math.random()*cols)};

const blocksarr = [];
let snake = [{ x: 1, y: 4 }];

let direction = "left";

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocksarr[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocksarr[ `${food.x}-${food.y}`].classList.add("food");

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } 
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    } 
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId);
        modal.style.display = "flex";
        startgameModal.style.display ="none";
        gameoverModal.style.display ="flex";
        return;
    }

    if(head.x == food.x && head.y == food.y){
        blocksarr[ `${food.x}-${food.y}`].classList.remove("food");
        food= {x:Math.floor(Math.random()*rows),y: Math.floor(Math.random()*cols)};
        blocksarr[ `${food.x}-${food.y}`].classList.add("food");

        snake.unshift(head);
        score +=1;
        scoreElement.innerText = score;

        if(score>highscore){
            highscore =score;
            localStorage.setItem("highscore", highscore.toString())
        }
    }

    snake.forEach((segment) => {
        blocksarr[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    snake.unshift(head);
    snake.pop();

    snake.forEach((segment) => {
        blocksarr[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

startButton.addEventListener("click",()=>{
    modal.style.display ="none";
    intervalId = setInterval(()=>{render()},500);
    timerIntervalId = setInterval(()=>{
        let [min,sec] = time.split(":").map(Number)
        if(sec==59){
            min+=1;
            sec=0;
        }else{
            sec +=1;
        }
        time = `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
        timeElement.innerText =time;
    },1000)
})

restartbutton.addEventListener("click", restartGame)

function restartGame() {

    clearInterval(intervalId);
    clearInterval(timerIntervalId);

    blocksarr[ `${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
        blocksarr[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    score =0;
    time=`00:00`;

    scoreElement.innerText = score;
    timeElement.innerText =time;
    highscoreElement.innerText = highscore;

    modal.style.display ="none";
    direction ="down";

    snake = [{ x: 1, y: 4 }];

    food= {x:Math.floor(Math.random()*rows),y: Math.floor(Math.random()*cols)};

    intervalId = setInterval(()=>{render()},500);

    timerIntervalId = setInterval(()=>{
        let [min,sec] = time.split(":").map(Number)
        if(sec==59){
            min+=1;
            sec=0;
        }else{
            sec +=1;
        }
        time = `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
        timeElement.innerText =time;
    },1000)
}

addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up";
    } else if (event.key == "ArrowDown") {
        direction = "down";
    } else if (event.key == "ArrowRight") {
        direction = "right";
    } else if (event.key == "ArrowLeft") {
        direction = "left";
    }
});
