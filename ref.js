const display = document.querySelector('.display');
const clear = document.querySelector('.clearBtn');
const deleteBtn = document.querySelector('.deleteBtn');
const divideBtn = document.querySelector('.divideBtn');
const multiplyBtn = document.querySelector('.multiplyBtn');
const minusBtn = document.querySelector('.minusBtn');
const addBtn = document.querySelector('.addBtn');
const equalsBtn = document.querySelector('.equalsBtn');
const numberButtons = document.querySelectorAll('.nums');
const decimalBtn = document.querySelector('.separator');

let num1 = "";
let num2 = "";
let operator = "";
let shouldResetDisplay = false;

function updateDisplay(value) {
  display.textContent = value;
}

function updateDecimalButton() {
  const currentNumber = operator === "" ? num1 : num2;
  if (decimalBtn) {
    decimalBtn.disabled = currentNumber.includes(".");
  }
}

function appendNumber(value) {
  if (shouldResetDisplay) {
    num1 = "";
    num2 = "";
    operator = "";
    shouldResetDisplay = false;
  }

  if (operator === "") {
    if (value === "." && num1.includes(".")) return;
    num1 += value;
    updateDisplay(num1);
  } else {
    if (value === "." && num2.includes(".")) return;
    num2 += value;
    updateDisplay(num2);
  }

  updateDecimalButton();
}

function setOperator(nextOperator) {
  if (num1 === "") return;

  // Chain operations if user enters a second number and picks another operator
  if (num2 !== "") {
    evaluate();
  }

  operator = nextOperator;
  shouldResetDisplay = false;
  updateDecimalButton();
}

function evaluate() {
  if (num1 === "" || operator === "" || num2 === "") return;

  let result = operate(operator, num1, num2);

  if (typeof result === "number" && !Number.isNaN(result)) {
    result = Math.round(result * 100000) / 100000;
  }

  updateDisplay(result);

  num1 = result === "Error" ? "" : String(result);
  num2 = "";
  operator = "";
  shouldResetDisplay = true;
  updateDecimalButton();
}

function clearDisplay() {
  num1 = "";
  num2 = "";
  operator = "";
  shouldResetDisplay = false;
  updateDisplay("0");
  updateDecimalButton();
}

function deleteLastDigit() {
  if (shouldResetDisplay) {
    clearDisplay();
    return;
  }

  if (operator === "") {
    num1 = num1.slice(0, -1);
    updateDisplay(num1 || "0");
  } else if (num2 !== "") {
    num2 = num2.slice(0, -1);
    updateDisplay(num2 || "0");
  } else {
    operator = "";
    updateDisplay(num1 || "0");
  }

  updateDecimalButton();
}

// Event Listeners
numberButtons.forEach((button) => {
  button.addEventListener("click", () => appendNumber(button.textContent.trim()));
});

if (decimalBtn) {
  decimalBtn.addEventListener("click", () => appendNumber("."));
}

addBtn.addEventListener("click", () => setOperator("+"));
minusBtn.addEventListener("click", () => setOperator("-"));
multiplyBtn.addEventListener("click", () => setOperator("*"));
divideBtn.addEventListener("click", () => setOperator("/"));
equalsBtn.addEventListener("click", evaluate);
clear.addEventListener("click", clearDisplay);

if (deleteBtn) {
  deleteBtn.addEventListener("click", deleteLastDigit);
}

// Math Functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "Error";
  return a / b;
}

function operate(op, a, b) {
  a = Number(a);
  b = Number(b);

  switch (op) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}