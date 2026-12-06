// ЛР №12. Завдання 3 — об'єднання об'єктів оператором spread

const car1 = {
  brand: "Skoda",
  model: "Octavia",
  year: 2012,
};

const car2 = {
  brand: "Renault",
  model: "Logan",
  color: "сірий",
};

// brand і model є в обох об'єктах, тому в car3 потраплять значення з car2:
// він розгортається останнім і перезаписує однакові властивості
const car3 = { ...car1, ...car2 };

console.log(car3);
