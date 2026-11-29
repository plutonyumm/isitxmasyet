const today = new Date();
const isDecember = today.getMonth() === 11;
const is25th = today.getDate() === 25;

if (isDecember && is25th) {
  document.getElementById("answer").textContent = "yup :D";
}