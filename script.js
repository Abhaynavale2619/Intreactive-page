
// Read elements from the DOM
const countElement = document.getElementById("count");
const messageElement = document.getElementById("message");

const increaseButton = document.getElementById("increaseBtn");
const messageButton = document.getElementById("messageBtn");
const themeButton = document.getElementById("themeBtn");

let count = 0;

// Messages to display
const messages = [
    "Great job! You changed the page with JavaScript.",
    "The DOM lets JavaScript update HTML elements.",
    "Each button uses an event listener.",
    "Keep practising — you are learning JavaScript!"
];

let messageIndex = 0;

// Event Listener 1: Increase Counter
increaseButton.addEventListener("click", function () {
    count = count + 1;
    countElement.textContent = count;
});

// Event Listener 2: Change Message
messageButton.addEventListener("click", function () {
    messageElement.textContent = messages[messageIndex];

    messageIndex = (messageIndex + 1) % messages.length;
});

// Event Listener 3: Toggle Dark Mode
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "Switch to Light Mode";
    } else {
        themeButton.textContent = "Toggle Dark Mode";
    }
});
