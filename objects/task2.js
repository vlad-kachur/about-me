// ЛР №12. Завдання 2 — деструктуризація об'єкта

const book = {
  title: "Тигролови",
  author: "Іван Багряний",
  year: 1944,
};

const { title, author } = book;

console.log(`Назва: ${title}`);
console.log(`Автор: ${author}`);
