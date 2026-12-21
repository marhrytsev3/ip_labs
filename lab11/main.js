const lines = [];

function log(text) {
  console.log(text);
  lines.push(text);
}

// Завдання 1: Іменована функція calculateSum(n)
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
log("Завдання 1: calculateSum(5) = " + calculateSum(5)); // 15

// Завдання 2: Функціональний вираз multiply(a, b)
const multiply = function(a, b) {
  return a * b;
};
log("Завдання 2: multiply(4, 6) = " + multiply(4, 6)); // 24

// Завдання 3: Стрілкова функція power(a, b)
const power = (a, b) => a ** b;
log("Завдання 3: power(2, 5) = " + power(2, 5)); // 32

// Завдання 4: Рекурсивна функція harmonicSeries(n)
function harmonicSeries(n) {
  if (n <= 1) {
    return 1;
  }
  return 1 / n + harmonicSeries(n - 1);
}
log("Завдання 4: harmonicSeries(5) = " + harmonicSeries(5).toFixed(4)); // 2.2833

// Завдання 5: Функція-замикання createMultiplier(multiplier)
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
log("Завдання 5: double(4) = " + double(4) + ", triple(4) = " + triple(4)); // 8, 12

// Завдання 6*: processSet(set, callback)
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

const numbers = new Set([1, 2, 3, 4, 5]);
const squared = [];
processSet(numbers, (el) => {
  squared.push(el * el);
});
log("Завдання 6*: квадрати елементів Set = " + squared.join(", ")); // 1, 4, 9, 16, 25

document.getElementById("output").textContent = lines.join("\n");
