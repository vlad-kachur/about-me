// ЛПР №8. Завдання 1.3 — об'єм циліндра
// Для прикладу взято відро з фарбою

const radius = 1.5;
const height = 3.2;

// V = π · r² · h
const volume = Math.PI * radius * radius * height;

console.log(`Радіус: ${radius}`);
console.log(`Висота: ${height}`);
console.log(`Об'єм циліндра: ${volume.toFixed(2)}`);
