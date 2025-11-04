function playGame() {

let humanScore = 0;
let computerScore = 0;

let rockBtn = document.createElement("button");
let paperBtn = document.createElement("button");
let scissorsBtn = document.createElement("button");
let results = document.createElement("div");
let runningScore = document.createElement("div");
let winner = document.createElement("div");
let body = document.querySelector("body");

rockBtn.textContent = "Rock";
paperBtn.textContent = "Paper";
scissorsBtn.textContent = "Scissors";

body.append(rockBtn, paperBtn, scissorsBtn);

rockBtn.addEventListener('click', () =>
    playRound("rock",getComputerChoice()));
paperBtn.addEventListener('click', () =>
    playRound("paper",getComputerChoice()));
scissorsBtn.addEventListener('click', () =>
    playRound("scissors",getComputerChoice()));




function getComputerChoice() {
    let choice = Math.random();
    if (choice < .33) {
        return "rock";
    } else if (choice < .66) {
        return "scissors";
    } else {
        return "paper";
    }
};


    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            results.textContent = ("It's a tie");
            body.append(results, runningScore)
        } else if
            ((humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "rock")) {
            humanScore += 1;
            results.textContent = (`You win! ${humanChoice} beats ${computerChoice}`);
            runningScore.textContent = `You: ${humanScore} Computer: ${computerScore}`;
            body.append(results, runningScore)
        } else {
            computerScore += 1;
            results.textContent = (`You lose! ${computerChoice} beats ${humanChoice}`);
            runningScore.textContent = `You: ${humanScore} Computer: ${computerScore}`;
            body.append(results, runningScore)
        }

        if (humanScore === 5 || computerScore === 5) {
            winnerResult() };
    }

    function winnerResult() {
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;
    
    if (humanScore > computerScore) {
        winner.textContent = (`Congrats! You are the winner! with ${humanScore} points to ${computerScore}`);
        body.append(winner);
    } else if (humanScore < computerScore) {
        winner.textContent = (`Better luck next time...You lost with ${computerScore} points to ${humanScore}`);
        body.append(winner);
    } else {
        winner.textContent = ("You tied. Boooring");
        body.append(winner);
    }
};
    
};


playGame()