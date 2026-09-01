console.log("this is a rps game");
let userMove = "";
let computerMove = "";
let result = "";

let gameSummary = JSON.parse(localStorage.getItem("gameSummary")) || {
  wins: 0,
  ties: 0,
  losses: 0,
  gamesPlayed: 0,
};
let gameHistory = JSON.parse(localStorage.getItem("gameHistory")) || [];
renderGameSummary();
renderGameHistory();

function captureUserMove(move) {
  userMove = move;
  console.log(`User move is ${userMove}`);
}
function generateComputerMove() {
  const randNum = Math.random();
  if (randNum <= 1 / 3) {
    computerMove = "Rock";
  } else if (randNum > 1 / 3 && randNum < 2 / 3) {
    computerMove = "Paper";
  } else {
    computerMove = "Scissor";
  }
  console.log(`Computer move is ${computerMove}`);
}
function evaluateMoves() {
  if (userMove === "Rock") {
    if (computerMove === "Rock") {
      result = "Tie";
    } else if (computerMove === "Paper") {
      result = "Lose";
    } else {
      result = "Win";
    }
  } else if (userMove === "Scissor") {
    if (computerMove === "Scissor") {
      result = "Tie";
    } else if (computerMove === "Rock") {
      result = "Lose";
    } else {
      result = "Win";
    }
  } else if (userMove === "Paper") {
    if (computerMove === "Paper") {
      result = "Tie";
    } else if (computerMove === "Scissor") {
      result = "Lose";
    } else {
      result = "Win";
    }
  }
  console.log(`result is ${result}`);
  return result;
}
function updateGameState() {
  gameSummary.gamesPlayed++;
  if (result === "Win") {
    gameSummary.wins++;
  } else if (result === "Lose") {
    gameSummary.losses++;
  } else if (result === "Tie") {
    gameSummary.ties++;
  }
  const game = {
    gameNumber: gameSummary.gamesPlayed,
    userMove: userMove,
    computerMove,
    result,
  };
  gameHistory.push(game);
}
function persistGameState() {
  localStorage.setItem("gameSummary", JSON.stringify(gameSummary));
  localStorage.setItem("gameHistory", JSON.stringify(gameHistory));
}
function renderGameSummary() {
  document.getElementById("wins").innerHTML = gameSummary.wins;
  document.getElementById("losses").innerHTML = gameSummary.losses;
  document.getElementById("ties").innerHTML = gameSummary.ties;
  document.getElementById("gamesPlayed").innerHTML = gameSummary.gamesPlayed;
}
function renderGameHistoryIncremental() {
  const newRow = document.createElement("tr");
  let gameHistoryHTML = `
    <tr>
        <td>${gameSummary.gamesPlayed}</td>
        <td>${userMove}</td>
        <td>${computerMove}</td>
        <td>${result}</td>
    </tr>
    `;
  newRow.innerHTML = gameHistoryHTML;
  const gameHistoryTableElement = document.getElementById("gameHistory");
  gameHistoryTableElement.appendChild(newRow);
}
function renderGameHistory() {
  let gameHistoryHTML = `
    <tr>
            <th>#</th>
            <th>User Move</th>
            <th>Computer Move</th>
            <th>Result</th>
    </tr>
    `;
  for (const item of gameHistory) {
    gameHistoryHTML += `
        <tr>
            <td>${item.gameNumber}</td>
            <td>${item.userMove}</td>
            <td>${item.computerMove}</td>
            <td>${item.result}</td>
        </tr>
    `;
  }
  document.getElementById("gameHistory").innerHTML = gameHistoryHTML;
}
function resetGame() {
  gameHistory = [];
  gameSummary = {
    wins: 0,
    ties: 0,
    losses: 0,
    gamesPlayed: 0,
  };
  persistGameState();
  renderGameHistory();
  renderGameSummary();
}
function playGame(move) {
  captureUserMove(move);
  generateComputerMove();
  evaluateMoves();
  updateGameState();
  persistGameState();
  renderGameSummary();
  renderGameHistoryIncremental();
}
