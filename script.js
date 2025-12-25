let cards = [
  { image: "images/1.jpg", text: "Пауза сейчас важнее действия. Не торопи событие." },
  { image: "images/2.jpg", text: "Решение уже созрело. Ты просто боишься его признать." },
  { image: "images/3.jpg", text: "Отпусти контроль. Ситуация выровняется сама." },
  { image: "images/4.jpg", text: "Сделай первый шаг — дальше путь покажут." }
];

let usedCards = [];

const button = document.getElementById("drawBtn");
const result = document.getElementById("result");
const cardImage = document.getElementById("cardImage");
const cardText = document.getElementById("cardText");

button.addEventListener("click", () => {
  if (cards.length === 0) {
    cards = usedCards;
    usedCards = [];
  }

  const randomIndex = Math.floor(Math.random() * cards.length);
  const card = cards.splice(randomIndex, 1)[0];
  usedCards.push(card);

  cardImage.src = card.image;
  cardText.textContent = card.text;
  result.classList.remove("hidden");
});