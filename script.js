const scoreMap = [0, 15, 30, 40];

let isTiebreak = false;
let tiebreakA = 0;
let tiebreakB = 0;

let pointA = 0;
let pointB = 0;

let gameA = 0;
let gameB = 0;

let history = [];

function getPlayerName(player) {
  if (player === 'A') {
    return document.getElementById("nameA").value || "Player A";
  } else {
    return document.getElementById("nameB").value || "Player B";
  }
}

function saveHistory() {
  history.push({
    pointA,
    pointB,
    gameA,
    gameB,
    tiebreakA,
    tiebreakB,
    isTiebreak
  });
}

function undoPoint() {

  if (history.length === 0) return;

  const previous = history.pop();

  pointA = previous.pointA;
  pointB = previous.pointB;
  gameA = previous.gameA;
  gameB = previous.gameB;
  tiebreakA = previous.tiebreakA;
  tiebreakB = previous.tiebreakB;
  isTiebreak = previous.isTiebreak;

  document.getElementById("gameA").textContent = gameA;
  document.getElementById("gameB").textContent = gameB;

  if (isTiebreak) {
    document.getElementById("scoreA").textContent = tiebreakA;
    document.getElementById("scoreB").textContent = tiebreakB;
  } else {
    updateScore();
  }
}

function addPoint(player) {

  saveHistory();

  if (isTiebreak) {
    handleTiebreak(player);
    return;
  }

  if (player === 'A') {
    pointA++;
  } else {
    pointB++;
  }

  updateScore();
}

function updateScore() {

  if (pointA >= 3 && pointB >= 3) {

    if (pointA === pointB) {
      document.getElementById("scoreA").textContent = "Deuce";
      document.getElementById("scoreB").textContent = "Deuce";
      return;
    }

    if (pointA === pointB + 1) {
      document.getElementById("scoreA").textContent = "Ad";
      document.getElementById("scoreB").textContent = "";
      return;
    }

    if (pointB === pointA + 1) {
      document.getElementById("scoreB").textContent = "Ad";
      document.getElementById("scoreA").textContent = "";
      return;
    }

    if (pointA >= pointB + 2) {
      winGame('A');
      return;
    }

    if (pointB >= pointA + 2) {
      winGame('B');
      return;
    }
  }

  document.getElementById("scoreA").textContent = scoreMap[pointA] ?? 0;
  document.getElementById("scoreB").textContent = scoreMap[pointB] ?? 0;

  if (pointA === 4) winGame('A');
  if (pointB === 4) winGame('B');
}

function winGame(player) {

  if (player === 'A') {
    gameA++;
    document.getElementById("gameA").textContent = gameA;
  } else {
    gameB++;
    document.getElementById("gameB").textContent = gameB;
  }

  alert(getPlayerName(player) + " Game!");

  resetPoints();
  checkSetWinner();
}

function checkSetWinner() {

  if (gameA === 6 && gameB === 6) {
    isTiebreak = true;
    alert("Tiebreak Start!");
    return;
  }

  if (gameA >= 6 && gameA >= gameB + 2) {
    alert(getPlayerName('A') + " Wins the Set!");
    resetMatch();
  }

  if (gameB >= 6 && gameB >= gameA + 2) {
    alert(getPlayerName('B') + " Wins the Set!");
    resetMatch();
  }
}

function resetPoints() {
  pointA = 0;
  pointB = 0;
  document.getElementById("scoreA").textContent = 0;
  document.getElementById("scoreB").textContent = 0;
}

function resetMatch() {

  gameA = 0;
  gameB = 0;

  pointA = 0;
  pointB = 0;

  tiebreakA = 0;
  tiebreakB = 0;

  isTiebreak = false;

  history = [];

  document.getElementById("scoreA").textContent = 0;
  document.getElementById("scoreB").textContent = 0;
  document.getElementById("gameA").textContent = 0;
  document.getElementById("gameB").textContent = 0;
}

function handleTiebreak(player) {

  if (player === 'A') {
    tiebreakA++;
  } else {
    tiebreakB++;
  }

  document.getElementById("scoreA").textContent = tiebreakA;
  document.getElementById("scoreB").textContent = tiebreakB;

  if (tiebreakA >= 7 && tiebreakA >= tiebreakB + 2) {
    gameA++;
    document.getElementById("gameA").textContent = gameA;
    alert(getPlayerName('A') + " Wins the Set!");
    resetMatch();
  }

  if (tiebreakB >= 7 && tiebreakB >= tiebreakA + 2) {
    gameB++;
    document.getElementById("gameB").textContent = gameB;
    alert(getPlayerName('B') + " Wins the Set!");
    resetMatch();
  }
}