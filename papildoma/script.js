// 8 skirtingi emoji -> 8 poros -> 16 kortelių
const emojis = ["🍎", "🐶", "🚀", "🌸", "🎸", "⚽", "🍕", "🐱"];

// Paimame HTML elementus, su kuriais dirbsime
const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const pairsText = document.getElementById("pairs");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

// Žaidimo būsena
let firstCard = null;   // pirma atversta kortelė
let secondCard = null;  // antra atversta kortelė
let lockBoard = false;  
let moves = 0;          
let pairs = 0;          // rastų porų skaičius

// Sumaišo masyvą (Fisher-Yates algoritmas)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // atsitiktinis indeksas nuo 0 iki i
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

// Pradeda (arba perkrauna) žaidimą
function startGame() {
  
  board.innerHTML = "";
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  moves = 0;
  pairs = 0;
  movesText.textContent = moves;
  pairsText.textContent = pairs;
  message.textContent = "";

  
  const cards = shuffle([...emojis, ...emojis]);

  // Kiekvienam emoji sukuriame kortelę (mygtuką)
  cards.forEach(function (emoji) {
    const card = document.createElement("button");
    card.classList.add("card");
    card.dataset.emoji = emoji; // emoji pasislepia data-emoji atribute
    card.textContent = "?";     // užversta kortelė rodo klaustuką
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

// Vykdoma paspaudus kortelę
function flipCard(event) {
  const card = event.currentTarget;

  if (lockBoard) return;                       
  if (card.classList.contains("open")) return; // jau atversta ar rasta kortelė

  // Atverčiame kortelę
  card.classList.add("open");
  card.textContent = card.dataset.emoji;

  // Jei tai pirma kortelė, ją įsimename ir laukiame antros
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesText.textContent = moves;

  checkMatch();
}

// Patikrina, ar dvi atverstos kortelės sutampa
function checkMatch() {
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    // Pora rasta: kortelės lieka atverstos
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    pairs++;
    pairsText.textContent = pairs;
    resetTurn();

    // Jei rastos visos poros, žaidimas laimėtas
    if (pairs === emojis.length) {
      message.textContent = "🎉 Laimėjai per " + moves + " ėjimų!";
    }
  } else {
    // Ne pora: trumpai parodome ir užverčiame atgal
    lockBoard = true;
    setTimeout(function () {
      firstCard.classList.remove("open");
      secondCard.classList.remove("open");
      firstCard.textContent = "?";
      secondCard.textContent = "?";
      resetTurn();
    }, 800); // 800 ms = 0,8 sekundės
  }
}

// Paruošia kitą ėjimą
function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

// isnaujo
restartButton.addEventListener("click", startGame);

// kai atsidaro puslapis zaidimas prasideda
startGame();
