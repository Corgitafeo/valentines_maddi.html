const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const playArea = document.querySelector(".buttons");
const question = document.getElementById("question");

let scale = 1;
let noCount = 0;

const messages = [
    "Estas segura ? 🥺",
    "Piensalo otravez ? 💭",
    "Ya me estoy poniendo nervioso 😭",
    "Es tu ultimo chance… 👀",
    "Okay pero… porfavor? 💖",
    "Yo se que tu quieres 😌",
    "Pero yo te quiero 😔",
    "Ya me esta doliendo el corazon 💔"
];

function moveNoButton() {
    const area = playArea.getBoundingClientRect();
    const btn = noBtn.getBoundingClientRect();

    const maxX = area.width - btn.width;
    const maxY = area.height - btn.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    scale += 0.18;
    yesBtn.style.transform = `scale(${scale})`;


    noCount++;
    const msgIndex = Math.min(noCount, messages.length - 1);

    question.style.opacity = 0;
    setTimeout(() => {
        question.textContent = messages[msgIndex];
        question.style.opacity = 1;
    }, 150);
}

["mouseenter", "click", "touchstart", "pointerdown"].forEach(event => {
    noBtn.addEventListener(event, (e) => {
        e.preventDefault();
        moveNoButton();
    });
});

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
    <main style="height:100vh;display:grid;place-items:center;font-family:Arial;">
      <h1 class="pop" style="color:#22c55e;"> 🧡DIJO QUE SI!!!! Te quiero Corazon 🧡</h1>
    </main>
  `;
});


function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 700);


window.addEventListener("load", moveNoButton);