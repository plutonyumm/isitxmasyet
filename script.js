const answer = document.getElementById("answer");
const countdown = document.getElementById("countdown");
const progressBar = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const confettiLayer = document.getElementById("confetti");
const isNaughty = Math.random() < 0.05;

function addChristmasConfetti() {
  if (confettiLayer.childElementCount > 0) return;

  for (let index = 0; index < 50; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${Math.random() * 100}%`;
    piece.style.width = `${6 + Math.random() * 5}px`;
    piece.style.height = `${10 + Math.random() * 9}px`;
    piece.style.animationDuration = `${5 + Math.random() * 5}s`;
    piece.style.animationDelay = `${-Math.random() * 10}s`;
    confettiLayer.append(piece);
  }
}

function updateCountdown() {
  const now = new Date();
  const year =
    now.getMonth() === 11 && now.getDate() > 25
      ? now.getFullYear() + 1
      : now.getFullYear();
  const christmas = new Date(year, 11, 25);
  const previousChristmas = new Date(year - 1, 11, 25);
  const progress =
    ((now - previousChristmas) / (christmas - previousChristmas)) * 100;

  const boundedProgress = Math.max(0, Math.min(100, progress));
  progressFill.style.width = `${boundedProgress}%`;
  progressBar.setAttribute("aria-valuenow", String(Math.round(boundedProgress)));

  const isChristmas = now.getMonth() === 11 && now.getDate() === 25;

  if (isChristmas) {
    addChristmasConfetti();
    answer.textContent = isNaughty
      ? "you're on the naughty list"
      : "you're on the nice list";
    countdown.textContent = "";
    return;
  }

  answer.textContent =
    now.getMonth() === 11 && now.getDate() === 24 ? "almosttt!" : "nope";

  const secondsLeft = Math.floor((christmas - now) / 1000);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  countdown.textContent =
    `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds until christmas`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// THIS TOOK SO FREAKING LONGGGGUHHHHHHHHHHHHHHHHHHHHHHHH