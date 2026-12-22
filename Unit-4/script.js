const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll("button[data-op]");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    const op = btn.dataset.op;

    if (Number.isNaN(a) || Number.isNaN(b)) {
      resultEl.textContent = "Please enter both numbers";
      return;
    }

    let answer;
    if (op === "+") answer = a + b;
    if (op === "-") answer = a - b;
    if (op === "*") answer = a * b;
    if (op === "/") {
      if (b === 0) {
        resultEl.textContent = "Cannot divide by zero";
        return;
      }
      answer = a / b;
    }

    resultEl.textContent = answer;
  });
});