const themeBtn = document.getElementById("themeBtn");
const helloBtn = document.getElementById("helloBtn");
const greetingText = document.getElementById("greetingText");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

helloBtn.addEventListener("click", () => {
  greetingText.textContent = "Welcome! Thanks for checking out Dalveer Bharti's portfolio.";
});