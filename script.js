const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let currentInput = "0";

const render = () => {
  display.textContent = currentInput;
};

const appendValue = (value) => {
  if (value === ".") {
    const lastNumber = currentInput.split(/[+\-*/%]/).pop();
    if (lastNumber.includes(".")) {
      return;
    }
  }

  if (currentInput === "0" && value !== ".") {
    currentInput = value;
  } else {
    currentInput += value;
  }

  render();
};

const appendOperator = (operator) => {
  if (/[+\-*/%]$/.test(currentInput)) {
    currentInput = currentInput.slice(0, -1) + operator;
  } else {
    currentInput += operator;
  }
  render();
};

const clearAll = () => {
  currentInput = "0";
  render();
};

const deleteLast = () => {
  currentInput = currentInput.length <= 1 ? "0" : currentInput.slice(0, -1);
  render();
};

const evaluate = () => {
  try {
    const safeExpression = currentInput.replace(/%/g, "/100");
    const result = Function(`"use strict"; return (${safeExpression})`)();

    if (!Number.isFinite(result)) {
      throw new Error("Resultado inválido");
    }

    currentInput = Number(result.toFixed(10)).toString();
  } catch {
    currentInput = "Erro";
  }

  render();
};

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { action, value } = button.dataset;

  if (action === "clear") {
    clearAll();
    return;
  }

  if (action === "delete") {
    deleteLast();
    return;
  }

  if (action === "equals") {
    evaluate();
    return;
  }

  if (currentInput === "Erro") {
    currentInput = "0";
  }

  if (/^[+\-*/%]$/.test(value)) {
    appendOperator(value);
    return;
  }

  appendValue(value);
});

window.addEventListener("keydown", (event) => {
  const allowed = "0123456789.+-*/%";

  if (allowed.includes(event.key)) {
    if (/^[+\-*/%]$/.test(event.key)) {
      appendOperator(event.key);
    } else {
      appendValue(event.key);
    }
    return;
  }

  if (event.key === "Enter" || event.key === "=") {
    evaluate();
    return;
  }

  if (event.key === "Backspace") {
    deleteLast();
    return;
  }

  if (event.key === "Escape") {
    clearAll();
  }
});