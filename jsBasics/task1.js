// ЛПР №7. Завдання 1
// Змінні для кожного примітивного типу даних

const userName = "Владислав Качур"; // string
const birthYear = 1996; // number
const likesEsports = true; // boolean
const militaryService = null; // null: службу не проходив, значення навмисно порожнє
let favouriteTeam; // undefined: змінна є, значення ще не задано

console.log(`userName = ${userName} (${typeof userName})`);
console.log(`birthYear = ${birthYear} (${typeof birthYear})`);
console.log(`likesEsports = ${likesEsports} (${typeof likesEsports})`);
// Для null оператор typeof повертає "object" — так склалося історично
console.log(`militaryService = ${militaryService} (${typeof militaryService})`);
console.log(`favouriteTeam = ${favouriteTeam} (${typeof favouriteTeam})`);
