const choices = ["rock", "paper", "scissors"];
let computerScore = 0;
let humanScore = 0;

const humanScoreElement = document.querySelector("#human-score");
const computerScoreElement = document.querySelector("#computer-score");
const resultElement = document.querySelector("#result");
const picksElement = document.querySelector("#picks");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#reset");

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  let result;

  if (humanChoice === computerChoice) {
    result = "Draw!";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You win this round!";
    humanScore++;
  } else {
    result = "Computer wins this round!";
    computerScore++;
  }

  humanScoreElement.textContent = humanScore;
  computerScoreElement.textContent = computerScore;
  resultElement.textContent = result;
  picksElement.textContent = `You chose ${humanChoice} · Computer chose ${computerChoice}`;

  if (humanScore === 5 || computerScore === 5) {
    endGame();
  }
}

function endGame() {
  choiceButtons.forEach((button) => {
    button.disabled = true;
  });

  if (humanScore > computerScore) {
    resultElement.textContent = "You won the match! 🎉";
  } else {
    resultElement.textContent = "Computer won the match! 🤖";
  }

  resetButton.classList.add("visible");
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice, getComputerChoice());
  });
});

resetButton.addEventListener("click", () => {
  humanScore = 0;
  computerScore = 0;
  humanScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  resultElement.textContent = "Choose your move!";
  picksElement.textContent = "";
  resetButton.classList.remove("visible");

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
});

