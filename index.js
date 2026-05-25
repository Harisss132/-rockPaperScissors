function getComputerChoice() {
    const randomNum = Math.random();

    let computerChoice;
    if(randomNum < 0.34) {
        computerChoice = "rock";
    } else if(randomNum <= 0.67) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }

    return computerChoice;
}

function getHumanChoice() {
    const validChoice = ["rock", "paper", "scissors"]
    let choice = prompt("Enter rock, paper or scisscors");

    if(choice === null) {
        throw new Error("Game Stop")
    }

    choice = choice.toLowerCase()

    if(validChoice.includes(choice)) {
        return choice
    } else {
        alert("Game Stoped")
        throw new Error("Must be valid input(rock, paper, scissors)")
    }
}

function playRound(humanChoice, computerChoice) {
    if(humanChoice === computerChoice) {
        return "you tie!"
    }

    if(humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "scissors" && computerChoice === "paper" || humanChoice === "paper" && computerChoice === "rock") {
        console.log(`You pick ${humanChoice} and computer pick ${computerChoice}. \n you beats the computer you win!`)
    } else {
        console.log(`You pick ${humanChoice} and computer pick ${computerChoice}. \n computer beats you, you lose!`)
    }
}

let humanChoice = getHumanChoice();
let computerChoice = getComputerChoice();

playRound(humanChoice, computerChoice);