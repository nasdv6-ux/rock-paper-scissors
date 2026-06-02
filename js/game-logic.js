// All code should be written in this file.
// player one stats
let playerOneMoveOneType;
let playerOneMoveTwoType;
let playerOneMoveThreeType;
let playerOneMoveOneValue;
let playerOneMoveTwoValue;
let playerOneMoveThreeValue;

// player two stats
let playerTwoMoveOneType;
let playerTwoMoveTwoType;
let playerTwoMoveThreeType;
let playerTwoMoveOneValue;
let playerTwoMoveTwoValue;
let playerTwoMoveThreeValue;


const setPlayerMoves = (player, moveOneType, moveOneValue, moveTwoType, moveTwoValue, moveThreeType, moveThreeValue) => {

    const cleanPlayer = player.trim().toLowerCase()
    if (!moveOneType || !moveTwoType || !moveThreeType) {
  return;
} 
if (!moveOneValue || !moveTwoValue || !moveThreeValue) {
  return;
} if (moveOneValue < 1 || moveTwoValue < 1 || moveThreeValue < 1) {
  return;
} if (moveOneValue > 99 || moveTwoValue > 99 || moveThreeValue > 99) {
  return;
} if ((moveOneValue +moveTwoValue + moveThreeValue) > 99) {
  return;
} const validMoves = ['rock', 'paper', 'scissors'];

if (
  !validMoves.includes(moveOneType) ||
  !validMoves.includes(moveTwoType) ||
  !validMoves.includes(moveThreeType)
) {
  return;
}
    if (cleanPlayer === 'player one') {
        playerOneMoveOneType = moveOneType;
        playerOneMoveOneValue = moveOneValue;

        playerOneMoveTwoType =  moveTwoType;
        playerOneMoveTwoValue = moveTwoValue;

        playerOneMoveThreeType = moveThreeType;
        playerOneMoveThreeValue = moveThreeValue;
    } else if (cleanPlayer === 'player two') {
        playerTwoMoveOneType = moveOneType;
        playerTwoMoveOneValue = moveOneValue;

        playerTwoMoveTwoType =  moveTwoType;
        playerTwoMoveTwoValue = moveTwoValue;

        playerTwoMoveThreeType = moveThreeType;
        playerTwoMoveThreeValue = moveThreeValue;
    }
}

// funstion for round winners
const getRoundWinner = (roundNumber) => {
  let playerOneMove;
  let playerOneValue;
  let playerTwoMove;
  let playerTwoValue;

  if (roundNumber === 1) {
    playerOneMove = playerOneMoveOneType;
    playerOneValue = playerOneMoveOneValue;
    playerTwoMove = playerTwoMoveOneType;
    playerTwoValue = playerTwoMoveOneValue;
  } else if (roundNumber === 2) {
    playerOneMove = playerOneMoveTwoType;
    playerOneValue = playerOneMoveTwoValue;
    playerTwoMove = playerTwoMoveTwoType;
    playerTwoValue = playerTwoMoveTwoValue;
  } else if (roundNumber === 3) {
    playerOneMove = playerOneMoveThreeType;
    playerOneValue = playerOneMoveThreeValue;
    playerTwoMove = playerTwoMoveThreeType;
    playerTwoValue = playerTwoMoveThreeValue;
  } else {
    return null;
  }

  // safety check
  if (!playerOneMove || !playerTwoMove || playerOneValue == null || playerTwoValue == null) {
    return null;
  }

  // 1. SAME MOVE → compare values
  if (playerOneMove === playerTwoMove) {
    if (playerOneValue > playerTwoValue) return "Player One";
    if (playerTwoValue > playerOneValue) return "Player Two";
    return "Tie";
  }

  // 2. ROCK
  if (playerOneMove === "rock") {
    if (playerTwoMove === "scissors") return "Player One";
    if (playerTwoMove === "paper") return "Player Two";
  }

  // 3. PAPER
  if (playerOneMove === "paper") {
    if (playerTwoMove === "rock") return "Player One";
    if (playerTwoMove === "scissors") return "Player Two";
  }

  // 4. SCISSORS
  if (playerOneMove === "scissors") {
    if (playerTwoMove === "paper") return "Player One";
    if (playerTwoMove === "rock") return "Player Two";
  }

  return null;
};

// funstion for game winners
const  getGameWinner = () => {
    let playerOneWins = 0;
    let playerTwoWins = 0;

    const round1 = getRoundWinner (1,playerOneMoveOneType, playerOneMoveOneValue, playerTwoMoveOneType, playerTwoMoveOneValue)
    const round2 = getRoundWinner (2,playerOneMoveTwoType, playerOneMoveTwoValue, playerTwoMoveTwoType, playerTwoMoveTwoValue)
    const round3 = getRoundWinner (3,playerOneMoveThreeType, playerOneMoveThreeValue, playerTwoMoveThreeType, playerTwoMoveThreeValue)
 //safety check
    if ( !playerOneMoveOneType || playerOneMoveOneValue == null || !playerOneMoveTwoType || playerOneMoveTwoValue == null || !playerOneMoveThreeType || playerOneMoveThreeValue == null ||
  !playerTwoMoveOneType ||
  playerTwoMoveOneValue == null ||
  !playerTwoMoveTwoType ||
  playerTwoMoveTwoValue == null ||
  !playerTwoMoveThreeType ||
  playerTwoMoveThreeValue == null
) {
  return null;
}
    // count wins
  if (round1 === "Player One") playerOneWins++;
  if (round2 === "Player One") playerOneWins++;
  if (round3 === "Player One") playerOneWins++;

  if (round1 === "Player Two") playerTwoWins++;
  if (round2 === "Player Two") playerTwoWins++;
  if (round3 === "Player Two") playerTwoWins++;

  // decide final result
  if (playerOneWins > playerTwoWins) {
    return "Player One";
  } else if (playerTwoWins > playerOneWins) {
    return "Player Two";
  } else {
    return "Tie";
  }
}
