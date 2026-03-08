const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;

const box = 20;

let snake = [
    {x: 200, y: 200}
];

let food = {
    x: Math.floor(Math.random()*20)*box,
    y: Math.floor(Math.random()*20)*box
};

let direction = "RIGHT";
let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(e){

if(e.key === "ArrowUp" && direction !== "DOWN")
direction = "UP";

if(e.key === "ArrowDown" && direction !== "UP")
direction = "DOWN";

if(e.key === "ArrowLeft" && direction !== "RIGHT")
direction = "LEFT";

if(e.key === "ArrowRight" && direction !== "LEFT")
direction = "RIGHT";

}

function draw(){

ctx.fillStyle = "#000";
ctx.fillRect(0,0,canvas.width,canvas.height);

for(let i=0;i<snake.length;i++){

ctx.fillStyle = i === 0 ? "lime" : "green";

ctx.fillRect(snake[i].x, snake[i].y, box, box);

}

ctx.fillStyle = "red";
ctx.fillRect(food.x, food.y, box, box);

let snakeX = snake[0].x;
let snakeY = snake[0].y;

if(direction === "UP") snakeY -= box;
if(direction === "DOWN") snakeY += box;
if(direction === "LEFT") snakeX -= box;
if(direction === "RIGHT") snakeX += box;

if(snakeX === food.x && snakeY === food.y){

score++;
document.getElementById("score").innerText = score;

food = {
x: Math.floor(Math.random()*20)*box,
y: Math.floor(Math.random()*20)*box
};

}else{

snake.pop();

}

let newHead = {
x: snakeX,
y: snakeY
};

if(
snakeX < 0 ||
snakeY < 0 ||
snakeX >= canvas.width ||
snakeY >= canvas.height ||
collision(newHead, snake)
){
gameOver();
}

snake.unshift(newHead);

}

function collision(head, array){

for(let i=0;i<array.length;i++){

if(head.x === array[i].x && head.y === array[i].y){
return true;
}

}

return false;

}

let game = setInterval(draw,120);

function gameOver(){

clearInterval(game);

document.getElementById("gameOver").style.display="block";

}

function restartGame(){

location.reload();

}