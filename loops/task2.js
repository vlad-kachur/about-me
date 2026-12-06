// ЛР №10. Завдання 2 — таблиця множення циклом while

const number = 7;

console.log(`Таблиця множення на ${number} (while)`);

let factor = 1;

while (factor <= 10) {
  console.log(`${number} * ${factor} = ${number * factor}`);
  factor++; // без цього рядка цикл не завершився б
}
