/* =====================================
   DARK X RIDER
   SCRIPT.JS PART 1
===================================== */

// ===== Elements =====
const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const loadingPercent = document.getElementById("loadingPercent");

const lobby = document.getElementById("lobby");
const gameScreen = document.getElementById("gameScreen");

const playBtn = document.getElementById("playBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

const scoreText = document.getElementById("score");
const coinText = document.getElementById("coinText");
const speedText = document.getElementById("speed");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ===== Game Variables =====
let score = 0;
let coins = 0;
let speed = 8;

let gameRunning = false;
let loading = 0;

// Bike
const bike = {
    x: 0,
    y: 0,
    width: 40,
    height: 80,
    lane: 1
};

// ===== Resize Canvas =====
function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    bike.x = canvas.width / 2 - bike.width / 2;
    bike.y = canvas.height - 140;

}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ===== Loading Screen =====
const loadingTimer = setInterval(() => {

    loading++;

    loadingFill.style.width = loading + "%";
    loadingPercent.textContent = loading + "%";

    if (loading >= 100) {

        clearInterval(loadingTimer);

        loadingScreen.style.display = "none";

        lobby.style.display = "flex";

    }

}, 25);

// ===== Full Screen =====
fullscreenBtn.addEventListener("click", () => {

    if (!document.fullscreenElement) {

        document.documentElement.requestFullscreen();

    }

});

// ===== Start Game =====
playBtn.addEventListener("click", () => {

    lobby.style.display = "none";

    gameScreen.style.display = "block";

    score = 0;
    speed = 8;

    gameRunning = true;

    requestAnimationFrame(gameLoop);

});

// ===== Draw Bike =====
function drawBike() {

    ctx.fillStyle = "#00ff99";

    ctx.fillRect(
        bike.x,
        bike.y,
        bike.width,
        bike.height
    );

}

// ===== Draw Road =====
function drawRoad() {

    ctx.fillStyle = "#444";

    ctx.fillRect(
        canvas.width / 2 - 120,
        0,
        240,
        canvas.height
    );

}

// ===== Main Game Loop =====
function gameLoop() {

    if (!gameRunning) return;

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawRoad();

    drawBike();

    score++;

    scoreText.textContent = score;

    speedText.textContent = speed;

    requestAnimationFrame(gameLoop);

      }

/* =====================================
   DARK X RIDER
   SCRIPT.JS PART 2
===================================== */

// ===== Road Animation =====
let roadOffset = 0;

function drawRoad() {

    // Grass
    ctx.fillStyle = "#2e8b57";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    // Road
    ctx.fillStyle = "#444";
    ctx.fillRect(canvas.width/2-120,0,240,canvas.height);

    // Lane Lines
    ctx.fillStyle = "#ffffff";

    roadOffset += speed;

    if(roadOffset >= 80){
        roadOffset = 0;
    }

    for(let y=-80+roadOffset; y<canvas.height; y+=80){

        ctx.fillRect(canvas.width/2-3,y,6,40);

        ctx.fillRect(canvas.width/2-80,y,6,40);

        ctx.fillRect(canvas.width/2+74,y,6,40);

    }

}

// ===== Touch Controls =====
let moveLeft = false;
let moveRight = false;

canvas.addEventListener("touchstart",(e)=>{

    const x = e.touches[0].clientX;

    if(x < window.innerWidth/2){

        moveLeft = true;
        moveRight = false;

    }else{

        moveRight = true;
        moveLeft = false;

    }

});

canvas.addEventListener("touchend",()=>{

    moveLeft = false;
    moveRight = false;

});

// ===== Keyboard Support =====
window.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowLeft"){
        moveLeft = true;
    }

    if(e.key==="ArrowRight"){
        moveRight = true;
    }

});

window.addEventListener("keyup",(e)=>{

    if(e.key==="ArrowLeft"){
        moveLeft = false;
    }

    if(e.key==="ArrowRight"){
        moveRight = false;
    }

});

// ===== Bike Movement =====
function updateBike(){

    if(moveLeft){
        bike.x -= 7;
    }

    if(moveRight){
        bike.x += 7;
    }

    // Road Limits
    const leftLimit = canvas.width/2-120;
    const rightLimit = canvas.width/2+120-bike.width;

    if(bike.x < leftLimit){
        bike.x = leftLimit;
    }

    if(bike.x > rightLimit){
        bike.x = rightLimit;
    }

}

// ===== Speed =====
function updateSpeed(){

    if(speed < 22){

        speed += 0.002;

    }

}

// ===== Update Loop =====
function updateGame(){

    updateBike();

    updateSpeed();

    score += Math.floor(speed/2);

    scoreText.textContent = score;

    speedText.textContent = speed.toFixed(1);

}

// ===== Replace Game Loop =====
function gameLoop(){

    if(!gameRunning) return;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    drawRoad();

    updateGame();

    drawBike();

    requestAnimationFrame(gameLoop);

}

/* ==========================================
   EXTRA TRAFFIC CARS
   Script.js me add karo
========================================== */

const laneX = [
    canvas.width / 2 - 95,
    canvas.width / 2 - 20,
    canvas.width / 2 + 55
];

const trafficCars = [];

const trafficColors = [
    "#ff0000",
    "#00aaff",
    "#ffff00",
    "#00ff66",
    "#ffffff",
    "#ff00ff",
    "#ff8800"
];

// Spawn Cars
function createTraffic(){

    if(!gameRunning) return;

    trafficCars.push({

        x: laneX[Math.floor(Math.random()*3)],

        y: -120,

        width:40,

        height:80,

        speed:speed + Math.random()*5,

        color:trafficColors[
            Math.floor(Math.random()*trafficColors.length)
        ]

    });

}

setInterval(createTraffic,700);

// Draw Cars
function drawTrafficCars(){

    for(let i=trafficCars.length-1;i>=0;i--){

        let c=trafficCars[i];

        c.y+=c.speed;

        // Body
        ctx.fillStyle=c.color;
        ctx.fillRect(c.x,c.y,c.width,c.height);

        // Windshield
        ctx.fillStyle="#222";
        ctx.fillRect(c.x+6,c.y+8,28,18);

        // Lights
        ctx.fillStyle="#ffff66";
        ctx.fillRect(c.x+4,c.y+4,6,6);
        ctx.fillRect(c.x+30,c.y+4,6,6);

        // Tail Lights
        ctx.fillStyle="#ff2222";
        ctx.fillRect(c.x+4,c.y+70,6,6);
        ctx.fillRect(c.x+30,c.y+70,6,6);

        if(c.y>canvas.height+120){

            trafficCars.splice(i,1);

        }

    }

}

// Collision
function trafficCollision(){

    for(let c of trafficCars){

        if(

            bike.x < c.x+c.width &&
            bike.x+bike.width > c.x &&
            bike.y < c.y+c.height &&
            bike.y+bike.height > c.y

        ){

            gameOver();

        }

    }

}

/* =====================================
   DARK X RIDER
   SCRIPT.JS PART 3
   Traffic + Collision + Game Over
===================================== */

// ===== Traffic =====
let traffic = [];

function spawnCar(){

    const lanes = [
        canvas.width/2-95,
        canvas.width/2-20,
        canvas.width/2+55
    ];

    traffic.push({

        x: lanes[Math.floor(Math.random()*3)],
        y: -120,
        width: 40,
        height: 80,
        speed: speed + Math.random()*3

    });

}

setInterval(()=>{

    if(gameRunning){

        spawnCar();

    }

},1200);

// ===== Draw Traffic =====
function drawTraffic(){

    ctx.fillStyle = "#ff3030";

    for(let i=traffic.length-1;i>=0;i--){

        let car = traffic[i];

        car.y += car.speed;

        ctx.fillRect(
            car.x,
            car.y,
            car.width,
            car.height
        );

        if(car.y > canvas.height+100){

            traffic.splice(i,1);

        }

    }

}

// ===== Collision =====
function checkCollision(){

    for(let car of traffic){

        if(

            bike.x < car.x + car.width &&
            bike.x + bike.width > car.x &&
            bike.y < car.y + car.height &&
            bike.y + bike.height > car.y

        ){

            gameOver();

        }

    }

}

// ===== Game Over =====
function gameOver(){

    gameRunning = false;

    coins += Math.floor(score/20);

    document.getElementById("coins").textContent = coins;

    document.getElementById("earnedCoins").textContent =
    Math.floor(score/20);

    document.getElementById("finalScore").textContent =
    score;

    document.getElementById("gameOver").style.display =
    "flex";

}

// ===== Restart =====
document
.getElementById("restartBtn")
.addEventListener("click",()=>{

    traffic = [];

    score = 0;

    speed = 8;

    bike.x = canvas.width/2-bike.width/2;

    document.getElementById("gameOver").style.display =
    "none";

    gameRunning = true;

    requestAnimationFrame(gameLoop);

});

// ===== Update gameLoop =====
// drawTraffic();
// checkCollision();
//
// In gameLoop() drawBike() se pehle ye 2 lines add karna:
//
// drawTraffic();
// checkCollision();

drawTrafficCars();
trafficCollision();

/* =====================================
   DARK X RIDER
   SCRIPT.JS PART 4
   Sounds + Best Score + Finish
===================================== */

// ===== Sounds =====
const bgMusic = document.getElementById("bgMusic");
const engineSound = document.getElementById("engineSound");
const crashSound = document.getElementById("crashSound");
const buttonSound = document.getElementById("buttonSound");

// ===== Best Score =====
let bestScore =
Number(localStorage.getItem("dxr_best")) || 0;

document.getElementById("bestScore").textContent =
bestScore;

// ===== Start Button =====
playBtn.addEventListener("click",()=>{

    buttonSound.play().catch(()=>{});

    bgMusic.volume = 0.35;
    engineSound.volume = 0.45;

    bgMusic.play().catch(()=>{});
    engineSound.play().catch(()=>{});

});

// ===== Restart Button =====
document
.getElementById("restartBtn")
.addEventListener("click",()=>{

    buttonSound.play().catch(()=>{});

});

// ===== Home Button =====
document
.getElementById("homeBtn")
.addEventListener("click",()=>{

    buttonSound.play().catch(()=>{});

    document.getElementById("gameOver").style.display =
    "none";

    gameScreen.style.display = "none";

    lobby.style.display = "flex";

});

// ===== Update Game Over =====
const oldGameOver = gameOver;

gameOver = function(){

    oldGameOver();

    crashSound.play().catch(()=>{});

    engineSound.pause();

    if(score > bestScore){

        bestScore = score;

        localStorage.setItem(
            "dxr_best",
            bestScore
        );

    }

    document.getElementById("bestScore").textContent =
    bestScore;

};

// ===== FPS Counter =====
let fps = 0;

let lastTime = performance.now();

function updateFPS(){

    const now = performance.now();

    fps = Math.round(
        1000 / (now - lastTime)
    );

    lastTime = now;

    requestAnimationFrame(updateFPS);

}

updateFPS();

// ===== Prevent Double Touch =====
document.addEventListener(
    "gesturestart",
    e => e.preventDefault()
);

document.addEventListener(
    "contextmenu",
    e => e.preventDefault()
);

// ===== Save Coins =====
window.addEventListener("beforeunload",()=>{

    localStorage.setItem(
        "dxr_coins",
        coins
    );

});

// ===== Load Coins =====
const savedCoins =
Number(localStorage.getItem("dxr_coins")) || 0;

coins = savedCoins;

coinText.textContent = coins;

// ===== END =====
console.log("DARK X RIDER Loaded Successfully");
