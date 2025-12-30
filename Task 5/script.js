// script.js
const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const resetButton = document.getElementById("reset");
const resultScreen = document.getElementById("result-screen");
const resultMessage = document.getElementById("result-message");
const newGameButton = document.getElementById("new-game");

let currentPlayer = "X"; // X starts the game
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Winning combinations
const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// Handle cell clicks
cells.forEach((cell) => {
  cell.addEventListener("click", () => handleCellClick(cell));
});

function handleCellClick(cell) {
  const cellIndex = cell.getAttribute("data-index");

  if (gameState[cellIndex] !== "" || !gameActive) return;

  // Update game state
  gameState[cellIndex] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add("taken");

  if (checkWinner()) {
    showResult(`Player ${currentPlayer} Wins!`);
    gameActive = false;
    return;
  }

  if (gameState.every((cell) => cell !== "")) {
    showResult("It's a Draw!");
    gameActive = false;
    return;
  }

  // Switch players
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  message.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  return winningConditions.some((condition) => {
    return condition.every((index) => gameState[index] === currentPlayer);
  });
}

// Reset the game
resetButton.addEventListener("click", resetGame);

function resetGame() {
  currentPlayer = "X"
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}

// Show result screen
function showResult(result) {
  resultScreen.classList.remove("hidden");
  resultMessage.textContent = result;
}

// New Game
newGameButton.addEventListener("click", () => {
  resultScreen.classList.add("hidden");
  resetGame();
});
