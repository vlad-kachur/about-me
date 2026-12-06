// ЛР №9. Рівень успішності студента за середньою оцінкою

const averageGrade = 74;

let level;

if (averageGrade < 0 || averageGrade > 100) {
  level = "Некоректна оцінка: має бути число від 0 до 100";
} else if (averageGrade >= 91) {
  level = "Відмінно";
} else if (averageGrade >= 81) {
  level = "Дуже добре";
} else if (averageGrade >= 71) {
  level = "Добре";
} else if (averageGrade >= 60) {
  level = "Задовільно";
} else {
  level = "Незадовільно";
}

console.log(`Середня оцінка: ${averageGrade}`);
console.log(`Рівень успішності: ${level}`);
