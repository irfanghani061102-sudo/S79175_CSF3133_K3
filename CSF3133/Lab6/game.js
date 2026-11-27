
/* Global variables */
let wins = 0;
let losses = 0;
let draws = 0;
let results = [];
let gameStarted = false;

/* Start the game */
function startGame() {
    let name = document.getElementById("playerName").value;

    // Check if name is empty
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Display welcome message
    document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";

    // Display start date and time
    document.getElementById("startTime").innerHTML = "Game started on: " + new Date();

    // Allow the game to start
    gameStarted = true;
}

/* Generate a random choice for the computer */
function getComputerChoice() {

    // Array containing three choices
    let choices = ["rock", "paper", "scissors"];

    // Generate a random index from 0 to 2
    let randomIndex = Math.floor(Math.random() * 3);

    // Return the computer's choice
    return choices[randomIndex];
}


/* Play one round of the game */
function playRound(playerChoice) {

    // Check whether the game has started
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    // Get computer's random choice
    let computerChoice = getComputerChoice();

    // Determine the result
    let roundResult;

    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        roundResult = "Win";
        wins++;

    } else {
        roundResult = "Lose";
        losses++;
    }

    // Change the player and computer images
    document.getElementById("playerImg").src = playerChoice + ".jpg";
    document.getElementById("computerImg").src = computerChoice + ".jpg";

    // Display the result message
    let resultElement = document.getElementById("result");

    if (roundResult === "Win") {
        resultElement.innerHTML = "You Win!";
        resultElement.style.color = "green";

    } else if (roundResult === "Lose") {
        resultElement.innerHTML = "You Lose!";
        resultElement.style.color = "red";

    } else {
        resultElement.innerHTML = "It's a Draw!";
        resultElement.style.color = "grey";
    }

    // Update the scoreboard
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Store the result in the array
    results.push(roundResult);

    // Add a new row to the history table
    let roundNumber = results.length;

    document.getElementById("history").innerHTML +=
        "<tr>" +
        "<td>" + roundNumber + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + roundResult + "</td>" +
        "</tr>";
}

/* Display game summary */
function showSummary() {

    // Count the total wins using a for loop
    let totalWins = 0;

    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            totalWins++;
        }
    }

    // Calculate total rounds
    let totalRounds = results.length;

    // Calculate win percentage
    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round((totalWins / totalRounds) * 100);
    }

    // Display the summary
    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%";
}

/* Reset the game */
function resetGame() {

    // Reset all scores
    wins = 0;
    losses = 0;
    draws = 0;

    // Clear the results array
    results = [];

    // Reset the game status
    gameStarted = false;

    // Update the scoreboard
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    // Clear the history table
    document.getElementById("history").innerHTML =
        "<tr>" +
        "<th>Round</th>" +
        "<th>You</th>" +
        "<th>Computer</th>" +
        "<th>Result</th>" +
        "</tr>";

    // Clear result and summary messages
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";

    // Reset images
    document.getElementById("playerImg").src = "rock.jpg";
    document.getElementById("computerImg").src = "rock.jpg";

    // Clear welcome message and start time
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    // Clear player name
    document.getElementById("playerName").value = "";
}
