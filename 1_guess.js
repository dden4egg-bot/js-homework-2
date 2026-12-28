let low = 0;
let high = 100;
let attempts = 0;

alert("Загадайте число від 0 до 100. Я спробую його відгадати!");

while (low <= high) {
  const N = Math.floor((low + high) / 2);
  attempts++;

  const answer = prompt(
    "Ваше число > " + N + ", < " + N + " або == " + N + "?\n" +
    "Введіть: >  <  або ="
  );

  if (answer === null) {
    alert("Гру перервано.");
    break;
  }

  const a = answer.trim();

  if (a === "==" || a === "=" || a === "N" || a === "рівно") {
    alert("Я вгадав! Ваше число: " + N + ". Спроб: " + attempts);
    console.log("Вгадано число " + N + " за " + attempts + " спроб.");
    break;
  } else if (a === ">") {
    low = N + 1;
  } else if (a === "<") {
    high = N - 1;
  } else {
    alert("Некоректна відповідь. Введіть >, < або ==.");
    attempts--;
  }

  if (low > high) {
    alert("Щось пішло не так: діапазон порожній.");
    console.log("Діапазон порожній після " + attempts + " спроб.");
    break;
  }
}
