// ЛР №12. Завдання 5 — масив об'єктів, for...of і деструктуризація в циклі

const users = [
  { name: "Дмитро", email: "dmytro@example.com", age: 27 },
  { name: "Ірина", email: "iryna@example.com", age: 22 },
  { name: "Олег", email: "oleh@example.com", age: 35 },
];

for (const { name, email, age } of users) {
  console.log(`${name} (${age} р.) — ${email}`);
}
