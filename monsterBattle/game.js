// ЛР №13. Консольна гра «Битва з монстром»

// ---------- Учасники та предмети ----------

const player = {
  name: "Лицар Влад",
  health: 100,
  attackPower: 20,
};

const monster = {
  name: "Болотяний троль",
  health: 80,
  attackPower: 15,
};

const inventory = ["сокира", "оберіг", "аптечка"];

const MEDKIT_POWER = 25; // скільки HP повертає аптечка
const DANGER_LEVEL = 60; // нижче цієї межі герой лікується

// ---------- Функції ----------

// Зменшує здоров'я учасника, але не нижче нуля
function reduceHealth(character, damage) {
  character.health = character.health - damage;

  if (character.health < 0) {
    character.health = 0;
  }
}

// Удар гравця по монстру
function attack() {
  reduceHealth(monster, player.attackPower);
  console.log(`${player.name} б'є на ${player.attackPower}. У монстра лишилося ${monster.health} HP`);
}

// Удар монстра по гравцю
function monsterAttack() {
  reduceHealth(player, monster.attackPower);
  console.log(`${monster.name} б'є на ${monster.attackPower}. У героя лишилося ${player.health} HP`);
}

// Поточний стан обох учасників
function showStatus() {
  console.log(`[${player.name}: ${player.health} HP] [${monster.name}: ${monster.health} HP]`);
}

// Чи є предмет в інвентарі
function hasItem(item) {
  return inventory.includes(item);
}

// Герой використовує аптечку: вона лікує і зникає з інвентаря
function useMedkit() {
  inventory.splice(inventory.indexOf("аптечка"), 1);
  player.health += MEDKIT_POWER;
  console.log(`${player.name} відкриває аптечку: +${MEDKIT_POWER} HP, тепер ${player.health} HP`);
}

// ---------- Початок гри ----------

console.log("=== БИТВА З МОНСТРОМ ===");
showStatus();
console.log(`Інвентар (${inventory.length}): ${inventory.join(", ")}`);

// ---------- Битва ----------

let round = 0;

while (player.health > 0 && monster.health > 0) {
  round++;
  console.log(`\nРаунд ${round}`);

  attack();

  // Переможений монстр у відповідь не б'є
  if (monster.health === 0) {
    break;
  }

  monsterAttack();

  if (player.health > 0 && player.health < DANGER_LEVEL && hasItem("аптечка")) {
    useMedkit();
  }
}

// ---------- Результат ----------

console.log("\n=== КІНЕЦЬ БИТВИ ===");
showStatus();

if (player.health > 0) {
  console.log(`Перемога! ${player.name} здолав монстра. Раундів зіграно: ${round}.`);
} else {
  console.log(`Поразка. ${monster.name} виявився сильнішим.`);
}
