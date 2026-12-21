// Лабораторна робота №9 — Змінні, hoisting, область видимості, типи даних

console.log("=== Завдання 1: Hoisting ===");
console.log(a); // undefined (var піднімається на початок області видимості без ініціалізації)
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ для let)
} catch (err) {
  console.log("Помилка для b:", err.name + ": " + err.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ для const)
} catch (err) {
  console.log("Помилка для c:", err.name + ": " + err.message);
}
const c = 30;


console.log("\n=== Завдання 2: Область видимості ===");
function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }
  console.log("x =", x); // 5 (var має функціональну область видимості)

  try {
    console.log(y); // ReferenceError: y is not defined (let має блокову область видимості)
  } catch (err) {
    console.log("Помилка для y:", err.name + ": " + err.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined (const має блокову область видимості)
  } catch (err) {
    console.log("Помилка для z:", err.name + ": " + err.message);
  }
}

testScope();


console.log("\n=== Завдання 3: Приведення типів ===");
console.log('5 + "5" =', 5 + "5");           // "55" (число приводиться до рядка, конкатенація)
console.log('"5" - 2 =', "5" - 2);           // 3 (рядок приводиться до числа при відніманні)
console.log("true + false =", true + false); // 1 (true = 1, false = 0)
console.log("null + 1 =", null + 1);         // 1 (null приводиться до 0)
console.log("undefined + 1 =", undefined + 1); // NaN (undefined не можна коректно привести до числа)
console.log("0 == false ->", 0 == false);    // true (нестроге порівняння з приведенням типів)
console.log("0 === false ->", 0 === false);  // false (строге порівняння: різні типи number і boolean)


console.log("\n=== Завдання 4: const та Object.freeze() ===");
const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log("Змінений об'єкт person:", person);
// { name: "John", age: 31, city: "New York" }
// Властивості об'єкта змінювати можна, оскільки const захищає лише посилання.

// Спроба перевизначити саму змінну const:
// person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable (не спрацює)

// Робимо об'єкт незмінним за допомогою Object.freeze()
Object.freeze(person);
person.age = 40;
person.country = "USA";
console.log("Після Object.freeze() і спроби змін:", person);
// Значення залишились: { name: "John", age: 31, city: "New York" }


console.log("\n=== Завдання 5: Функція checkType(value) ===");
function checkType(value) {
  return typeof value;
}

console.log("checkType(10):", checkType(10));           // "number"
console.log('checkType("Hello"):', checkType("Hello")); // "string"
console.log("checkType(null):", checkType(null));       // "object"
