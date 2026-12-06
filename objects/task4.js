// ЛР №12. Завдання 4 — додавання і видалення властивостей

const person = {
  firstName: "Владислав",
  lastName: "Качур",
  age: 30,
};

person.email = "vlad.kachur@example.com";
delete person.age;

console.log(person);
