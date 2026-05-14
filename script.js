function getComputerChoice(){
    const randomNumber = Math.random();

    if (randomNumber < 0.33){
        return "rock";
    } else if (randomNumber < 0.66){
        return "paper";
    
    }
    else{
        return "scissors";
    }
}
function getHumanChoice(){
    const choice = prompt("Enter rock, paper, or scissors: ");
    return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){

    if (humanChoice === computerChoice){
        console.log("It's a tie!");
    }

    else if(
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    )
    {
        humanScore ++;
        console.log("You win!");
    }
    else{
        computerScore++;
        console.log("You lose!");
    }
}
function playGame(){
    for (let i = 0; i < 5; i++){

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        console.log("Human:", humanSelection);
        console.log("Computer:", computerSelection);

        playRound(humanSelection, computerSelection);

    }

    console.log("Final Human Score:", humanScore);
    console.log("Final Computer Score:", computerScore);

    if(humanScore > computerScore) {
        console.log("You won the game!");
    }
    else if(computerScore > humanScore){
        console.log("Computer has won the game!")
    }
    else{
        console.log("The game ended in a tie!");
    }
}
playGame();
