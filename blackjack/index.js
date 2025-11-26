// Game state variables
let firstCard;
let secondCard;
let sum;
let hasBlackJack = false;
let isAlive = true;
let message = "";

// DOM elements
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");

// Function to get a random card
function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber > 10) {
        return 10;          // Face cards
    } else if (randomNumber === 1) {
        return 11;          // Ace
    } else {
        return randomNumber; // Number cards
    }
}

// Start a new game
function startGame() {
    firstCard = getRandomCard();
    secondCard = getRandomCard();
    sum = firstCard + secondCard;
    isAlive = true;
    hasBlackJack = false;
    renderGame();
}

// Render the game state
function renderGame() {
    cardsEl.textContent = "Cards: " + firstCard + " " + secondCard;
    sumEl.textContent = "Sum: " + sum;

    if (sum < 20) {
        message = "Do you want to draw a new card?";
    } else if (sum >= 20 && sum < 21) {
        message = "You won!";
        isAlive = false;  // End game after winning
    } else if (sum === 21) {
        message = "You've got Blackjack!";
        hasBlackJack = true;
    } else {
        message = "You're out of the game!";
        isAlive = false;
    }

    messageEl.textContent = message;
}

// Draw a new card
function newCard() {
    if (isAlive && !hasBlackJack) {
        let card = getRandomCard();
        sum += card;

        // Append the new card to the cards display
        cardsEl.textContent += " " + card;

        renderGame();
    }
}
