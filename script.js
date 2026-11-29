const answer = document.getElementById("answer");
const countdown = document.getElementById("countdown");
const isNaughty = Math.random() < 0.05;

function updateCountdown() {
  const now = new Date();
  const isChristmas = now.getMonth() === 11 && now.getDate() === 25;

  if (isChristmas) {
    answer.textContent = isNaughty
      ? "you're on the naughty list"
      : "you're on the nice list";
    countdown.textContent = "";
    return;
  }

  answer.textContent =
    now.getMonth() === 11 && now.getDate() === 24 ? "almosttt!" : "nope";

  const year =
    now.getMonth() === 11 && now.getDate() > 25
      ? now.getFullYear() + 1
      : now.getFullYear();

  const christmas = new Date(year, 11, 25);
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