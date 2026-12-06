// ЛР №14. Робота з DOM та обробка подій

// ---------- Завдання 2. Зміна заголовка ----------

const heading = document.querySelector("#heading");
const changeBtn = document.querySelector("#changeBtn");

changeBtn.addEventListener("click", () => {
  heading.textContent = "Заголовок змінено кнопкою!";
  heading.style.color = "#0f766e";
  heading.style.fontSize = "28px";
});

// ---------- Завдання 3. Привітання з перевіркою ----------

const userName = document.querySelector("#userName");
const helloBtn = document.querySelector("#helloBtn");
const resetBtn = document.querySelector("#resetBtn");
const output = document.querySelector("#output");

// Виводить текст і задає йому стан: "ok" (зелений) або "error" (червоний)
function setOutput(text, state) {
  output.textContent = text;
  output.className = "output";

  if (state) {
    output.classList.add(`is-${state}`);
  }
}

function sayHello() {
  // trim() відкидає пробіли по краях, тому рядок із самих пробілів стає порожнім
  const name = userName.value.trim();

  if (!name) {
    setOutput("Помилка: поле порожнє. Введіть своє ім'я.", "error");
    return;
  }

  setOutput(`Привіт, ${name}!`, "ok");
}

helloBtn.addEventListener("click", sayHello);

// Те саме спрацьовує після натискання Enter у полі
userName.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    sayHello();
  }
});

resetBtn.addEventListener("click", () => {
  userName.value = "";
  setOutput("", null);
  userName.focus();
});
