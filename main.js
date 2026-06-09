let clicks = 0;
let timeLeft = 10;
let gameOver = false;


const clickBtn = document.getElementById("clickBtn");
const clicksText = document.getElementById("clicks");
const timerText = document.getElementById("timer");
const resultText = document.getElementById("result");


clickBtn.addEventListener("click", () => {
    if (gameOver) return;

    clicks++;
    clicksText.textContent = clicks;
});


const interval = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(interval);
    }
}, 1000);


setTimeout(() => {
    gameOver = true;
    clickBtn.disabled = true;

    resultText.textContent =
        `Стоп вы сделали ${clicks} нажати за 10 сек`;
}, 10000);


const text = document.getElementById('result');

let bright = false;

setInterval(() => {
    if (bright) {
        text.style.color = "greenyellow";
        text.style.textShadow = "0 0 5px greenyellow";
    } else {
        text.style.color = "yellow";
        text.style.textShadow = "0 0 20px yellow";
    }

    bright = !bright;
}, 1200); // 1200 мс = 1,2 секунды