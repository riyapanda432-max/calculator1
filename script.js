const screen = document.getElementById('screen');

function appendNumber(number) {
  screen.value += number;
}

function appendOperator(operator) {
  if (screen.value === '' && operator !== '-') return;
  const lastChar = screen.value.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    screen.value = screen.value.slice(0, -1) + operator;
  } else {
    screen.value += operator;
  }
}

function clearScreen() {
  screen.value = '';
}

function calculate() {
  try {
    if (screen.value === '') return;
    screen.value = Function('"use strict";return (' + screen.value + ')')();
  } catch (error) {
    screen.value = 'Error';
    setTimeout(() => clearScreen(), 1500);
  }
}