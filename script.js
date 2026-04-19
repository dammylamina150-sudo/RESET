// Scroll to meme
function scrollToMeme() {
    document.getElementById("memeSection").scrollIntoView({
        behavior: "smooth"
    });
}

// Redirect to project
function goToProject() {
    window.open("https://t.me", "_blank"); // replace later
}

// Reset messages
const messages = [
    "Close your charts. Drink water.",
    "You are not your portfolio.",
    "Go outside and touch grass 🌱",
    "Breathe. Nothing is that serious.",
    "Rest. Come back stronger.",
    "The market will still be here tomorrow."
];

function randomReset() {
    const random = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById("resetOutput").innerText = random;
}
function openPage(pageId) {
    // hide all pages
    const pages = document.querySelectorAll(".page");
    pages.forEach(p => p.style.display = "none");

    // show selected
    document.getElementById(pageId).style.display = "block";

    // scroll to it
    document.getElementById(pageId).scrollIntoView({ behavior: "smooth" });
}
function goHome() {
    window.location.href = "index.html";
}
const slider = document.getElementById("meterSlider");
const valueText = document.getElementById("meterValue");
const statusText = document.getElementById("meterStatus");
const messageText = document.getElementById("meterMessage");

slider.addEventListener("input", function () {
    const value = slider.value;

    valueText.innerText = value + "%";

    if (value <= 30) {
        statusText.innerText = "🟢 Calm";
        messageText.innerText = "You're doing fine. But still... go touch grass 🌱";
        statusText.style.color = "#22c55e";
    } 
    else if (value <= 70) {
        statusText.innerText = "🟡 Shaky";
        messageText.innerText = "You're getting cooked… step away a bit.";
        statusText.style.color = "#eab308";
    } 
    else {
        statusText.innerText = "🔴 Cooked";
        messageText.innerText = "LOG OFF NOW. This is not your moment.";
        statusText.style.color = "#ef4444";
    }
});










































const wheelOptions = [
    "Go outside and breathe 🌱",
    "Delete the app for 1 hour",
    "Stop checking charts",
    "Drink water right now 💧",
    "Take a 10 min walk",
    "You’re cooked. Log off 😂",
    "No trading today",
    "Touch grass immediately 🌿"
];

function spinWheel() {
    const resultBox = document.getElementById("wheelResult");

    resultBox.innerText = "Spinning... 🎡";

    setTimeout(() => {
        const random = Math.floor(Math.random() * wheelOptions.length);
        resultBox.innerText = wheelOptions[random];
    }, 1000);
}
function spinWheel() {
    const resultBox = document.getElementById("wheelResult");

    resultBox.innerText = "Spinning... 🎡";

    let count = 0;

    const interval = setInterval(() => {
        const random = Math.floor(Math.random() * wheelOptions.length);
        resultBox.innerText = wheelOptions[random];
        count++;

        if (count > 8) {
            clearInterval(interval);
        }
    }, 100);
}













