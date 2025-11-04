function getComputerChoice() {
    let choice = Math.random();
    if (choice < .33) {
        return "rock";
    } else if (choice < .66) {
        return "scissors";
    } else {
        return "paper";
    }
}


function getHumanChoice() {
    return prompt("Rock, paper, scissors...Shoot!")
}

function playGame() {

let humanScore = 0;
let computerScore = 0;


    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if
            ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "rock")) {
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore += 1;
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore += 1;
        }
    }
    
    for (let round = 1; round <= 5; round++) {

    const human = getHumanChoice().toLowerCase();
    const computer = getComputerChoice();
    playRound(human, computer);
    }

    if (humanScore > computerScore) {
        console.log(`Congrats! You are the winner! with ${humanScore} points to ${computerScore}`);
        } else if (humanScore < computerScore) {
            console.log(`Better luck next time...You lost with ${computerScore} points to ${humanScore}`);
        } else {
            console.log("You tied. Boooring")
        }

};


playGame()
