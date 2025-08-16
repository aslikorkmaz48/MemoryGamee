let grid = document.getElementById("grid");
let movesDisplay = document.getElementById("moves");
let timerDisplay = document.getElementById("timer");
let message = document.getElementById("message");
let difficultySelect = document.getElementById("difficulty");
let restartBtn = document.getElementById("restart");

let moves = 0;
let flipped = [];
let matched = [];
let timer = 0;
let interval;

function startGame() {
    clearInterval(interval);
    timer = 0;
    moves = 0;
    movesDisplay.textContent = "Hamle: 0";
    timerDisplay.textContent = "Süre: 0s";
    message.textContent = "";
    flipped = [];
    matched = [];

    let size = parseInt(difficultySelect.value);
    let totalCards = size * size;
    let values = [];
    for (let i = 0; i < totalCards / 2; i++) {
        values.push(i + 1);
        values.push(i + 1);
    }
    values.sort(() => Math.random() - 0.5);

    grid.innerHTML = "";
    grid.style.gridTemplateColumns = `repeat(${size}, 70px)`;

    values.forEach(val => {
        const card = document.createElement("div");
        card.classList.add("card");
        const inner = document.createElement("div");
        inner.classList.add("card-inner");
        const front = document.createElement("div");
        front.classList.add("card-front");
        front.textContent = val; // Kartın içeriği
        const back = document.createElement("div");
        back.classList.add("card-back");
        // back arka yüzü renkli veya resimli
        inner.appendChild(front);
        inner.appendChild(back);
        card.appendChild(inner);
        card.addEventListener("click", () => handleClick(card, val));
        grid.appendChild(card);
    });

    interval = setInterval(() => {
        timer++;
        timerDisplay.textContent = `Süre: ${timer}s`;
    }, 1000);
}

function handleClick(card, val) {
    if (card.classList.contains("flipped") || flipped.includes(card) || matched.includes(card)) return;

    card.classList.add("flipped");
    flipped.push({ card, val });

    if (flipped.length === 2) {
        moves++;
        movesDisplay.textContent = `Hamle: ${moves}`;
        if (flipped[0].val === flipped[1].val) {
            matched.push(flipped[0].card, flipped[1].card);
            flipped = [];
            if (matched.length === grid.children.length) {
                message.textContent = `Tebrikler! Oyunu ${moves} hamlede tamamladınız, süre: ${timer}s`;
                clearInterval(interval);
            }
        } else {
            setTimeout(() => {
                flipped.forEach(f => f.card.classList.remove("flipped"));
                flipped = [];
            }, 1000);
        }
    }
}

restartBtn.addEventListener("click", startGame);
difficultySelect.addEventListener("change", startGame);

startGame();