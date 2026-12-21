const outputEl = document.getElementById("output");

function showOutput(text) {
  console.log(text);
  outputEl.textContent = text;
}

// Завдання 1: Ромб із цифр розміру n
function task1() {
  const input = prompt("Введіть розмір ромба n (додатне ціле число):", "3");
  if (input === null) return;

  const n = parseInt(input, 10);
  if (isNaN(n) || n < 1) {
    alert("Будь ласка, введіть додатне ціле число.");
    return;
  }

  let result = "";

  // Верхня частина (разом із серединою)
  for (let i = 1; i <= n; i++) {
    let line = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) {
      line += j;
    }
    for (let j = i - 1; j >= 1; j--) {
      line += j;
    }
    result += line + "\n";
  }

  // Нижня частина
  for (let i = n - 1; i >= 1; i--) {
    let line = " ".repeat(n - i);
    for (let j = 1; j <= i; j++) {
      line += j;
    }
    for (let j = i - 1; j >= 1; j--) {
      line += j;
    }
    result += line + "\n";
  }

  showOutput("Завдання 1 (n = " + n + "):\n" + result);
}

// Завдання 2: Числовий ряд S = 1 + 1/2 + 1/3 + ... + 1/n
function task2() {
  const input = prompt("Введіть значення n для обчислення ряду:", "5");
  if (input === null) return;

  const n = parseInt(input, 10);
  if (isNaN(n) || n < 1) {
    alert("Будь ласка, введіть додатне ціле число.");
    return;
  }

  let sum = 0;
  let terms = [];

  for (let i = 1; i <= n; i++) {
    sum += 1 / i;
    if (i === 1) {
      terms.push("1");
    } else {
      terms.push("1/" + i);
    }
  }

  const text = "Завдання 2 (n = " + n + "):\nS = " + terms.join(" + ") + "\nСума ряду: " + sum.toFixed(4);
  showOutput(text);
  alert("Сума ряду S = " + sum.toFixed(4));
}

// Завдання 3: Вгадай випадкове число від 1 до 20
function task3() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let guess;

  do {
    const input = prompt("Вгадайте число від 1 до 20 (або натисніть Скасувати для виходу):");
    if (input === null) {
      showOutput("Завдання 3: Гру скасовано. Загадане число було " + secret + ".");
      return;
    }

    guess = parseInt(input, 10);
    if (isNaN(guess) || guess < 1 || guess > 20) {
      alert("Введіть ціле число від 1 до 20.");
      continue;
    }

    attempts++;

    if (guess < secret) {
      alert("Загадане число більше.");
    } else if (guess > secret) {
      alert("Загадане число менше.");
    } else {
      const msg = "Вітаємо! Ви вгадали число " + secret + " за " + attempts + " спроб(у/и).";
      alert(msg);
      showOutput("Завдання 3: " + msg);
    }
  } while (guess !== secret);
}
