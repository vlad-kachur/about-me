// ЛР №11. Аналіз оцінок студента
// Усі підрахунки зроблено власними циклами, без reduce(), Math.max() і filter()

const HIGH_GRADE = 10; // з якої оцінки вона вважається високою

// --- Завдання 1. Масив оцінок ---

const grades = [9, 11, 7, 10, 12, 8];

console.log("Оцінки студента:");
for (let i = 0; i < grades.length; i++) {
  console.log(`  ${i + 1}) ${grades[i]}`);
}
console.log(`Загальна кількість оцінок: ${grades.length}`);

// --- Завдання 2. Середній бал ---

function calculateAverage(grades) {
  let total = 0;

  for (const grade of grades) {
    total += grade;
  }

  return total / grades.length;
}

// --- Завдання 3. Найвища оцінка ---

function findMaxGrade(grades) {
  let best = grades[0];

  for (const grade of grades) {
    if (grade > best) {
      best = grade;
    }
  }

  return best;
}

// --- Завдання 4. Кількість високих оцінок ---

function countHighGrades(grades) {
  let amount = 0;

  for (const grade of grades) {
    if (grade >= HIGH_GRADE) {
      amount++;
    }
  }

  return amount;
}

console.log(`Середній бал студента: ${calculateAverage(grades)}`);
console.log(`Найвища оцінка: ${findMaxGrade(grades)}`);
console.log(`Кількість високих оцінок: ${countHighGrades(grades)}`);

// --- Завдання 5. Загальний результат ---

function showResults(grades) {
  const average = calculateAverage(grades);
  const maxGrade = findMaxGrade(grades);
  const highGrades = countHighGrades(grades);

  console.log("");
  console.log("===== АНАЛІЗ ОЦІНОК =====");
  console.log("");
  console.log(`Оцінки студента: ${grades.join(", ")}`);
  console.log(`Кількість оцінок: ${grades.length}`);
  console.log(`Середній бал: ${average}`);
  console.log(`Найвища оцінка: ${maxGrade}`);
  console.log(`Кількість високих оцінок: ${highGrades}`);
  console.log("");
  console.log("=========================");
}

showResults(grades);
