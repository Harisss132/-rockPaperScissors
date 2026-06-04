let computerScore = parseInt(0);
let userScore = parseInt(0);
let win = "You win";
let tie = "Draw";
let lose = "You lose";

let roundResult = document.getElementById("roundResult");
let userScoreSpan = document.getElementById("userScore");
let computerScoreSpan = document.getElementById("computerScore");
let theWinner = document.getElementById("winner");


function computerPlay() {
    let random = Math.random();

    if(random <= 0.3333) {
        return "rock"
    } else if( random >= 0.666) {
        return "paper"
    } else {
        return "scissors"
    }
}

function playRound(playerSelection) {
    if(userScore === 5 || computerScore === 5) return

    let computerSelection = computerPlay();
    let result = "";
    if(playerSelection === "paper" && computerSelection === "rock" || playerSelection === "rock" && computerSelection === "scissors" || playerSelection === "scissors" && computerSelection === "paper") {
        userScore++;
        result = win;
    } else if(playerSelection === computerSelection) {
        result = tie;
    } else {
        computerScore++;
        result = lose;
    }

    roundResult.textContent = `you chose ${playerSelection} and computer chose ${computerSelection} result ${result}`;
    userScoreSpan.textContent = `your score ${userScore}`;
    computerScoreSpan.textContent = `computer score ${computerScore}`;

    checkWinner();
}

const checkWinner = () => {
    if(userScore === 5) {
        theWinner.textContent = "congrats player win"
    } else if(computerScore === 5) {
        theWinner.textContent = "game over, computer win"
    }
}


document.getElementById("rock").addEventListener("click", () => playRound("rock"));
document.getElementById("paper").addEventListener("click", () => playRound("paper"));
document.getElementById("scissors").addEventListener("click", () => playRound("scissors"));
// let i = 0
// const play = () => {
//     let playerSelection = prompt("make a choice [rock, paper, scissors]");
//     let computerSelection = computerPlay();
//     console.log(`Your score is ${userScore}`);
//     console.log(`Computer score is ${computerScore}`);
//     console.log(playRound(playerSelection, computerSelection));
//     i++;

//     if(i !== 5) {
//         play()
//     } else {
//         return console.log(`Game over, your score ${userScore} & computer score ${computerScore}`);
//     }
// }

// play()