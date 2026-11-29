const today = new Date();
const isDecember = today.getMonth() === 11;
const is25th = today.getDate() === 25;
const is24th = today.getDate() === 24;

if (isDecember && is25th) {
  document.getElementById("answer").textContent = "yup :D";
} else if (isDecember && is24th) {
  document.getElementById("answer").textContent = "almosttt!";
}