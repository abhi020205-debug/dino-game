const dino = document.getElementById("dino");
const game = document.getElementById("game");
const scoreText = document.getElementById("score");

// Jump sound (.opus)
const jumpSound = document.createElement("audio");
jumpSound.innerHTML = `
  <source src="jump.opus" type="audio/ogg; codecs=opus">
`;

// Game over sound (.mp3)
const gameOverSound = new Audio("gameover.mp3");

let score = 0;
let speed = 2;
let obstacles = [];

// Unlock audio on mobile (IMPORTANT)
document.addEventListener("touchstart", () => {
  jumpSound.play().then(() => {
    jumpSound.pause();
    jumpSound.currentTime = 0;
  });

  gameOverSound.play().then(() => {
    gameOverSound.pause();
    gameOverSound.currentTime = 0;
  });
}, { once: true });

// Jump function
function jump() {
  if (!dino.classList.contains("jump")) {
    jumpSound.currentTime = 0;
    jumpSound.play();

    dino.classList.add("jump");
    setTimeout(() => dino.classList.remove("jump"), 400);
  }
}

// Controls
document.addEventListener("keydown", jump);
document.addEventListener(
  "touchstart",
  e => {
    e.preventDefault();
    jump();
  },
  { passive: false }
);

// Create obstacles
function createObstacle() {
  const obstacle = document.createElement("div");
  obstacle.classList.add("obstacle");

  if (Math.random() > 0.5) {
    obstacle.classList.add("cactus");
  } else {
    obstacle.classList.add("bird");
  }

  obstacle.style.right = "-40px";
  game.appendChild(obstacle);
  obstacles.push(obstacle);
}

// Game loop
setInterval(() => {
  obstacles.forEach((obstacle, index) => {
    let right = parseInt(obstacle.style.right);
    obstacle.style.right = right + speed + "px";

    const dinoBottom = parseInt(
      window.getComputedStyle(dino).getPropertyValue("bottom")
    );

    // Collision detection
    if (right > 530 && right < 570) {
      if (
        (obstacle.classList.contains("cactus") && dinoBottom < 40) ||
        (obstacle.classList.contains("bird") && dinoBottom > 50)
      ) {
        gameOverSound.play();
        alert("Game Over!\nScore: " + score);
        location.reload();
      }
    }

    // Passed obstacle
    if (right > 620) {
      obstacle.remove();
      obstacles.splice(index, 1);
      score++;
      scoreText.innerText = "Score: " + score;

      if (score % 5 === 0) speed += 0.5;
    }
  });
}, 20);

// Spawn obstacles
setInterval(createObstacle, 2000);