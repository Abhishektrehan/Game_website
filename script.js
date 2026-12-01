function showMessage(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);

}


// TOURNAMENT BUTTON

function joinTournament(game) {

    showMessage("You selected " + game + "!");

}


// SEARCH FUNCTION

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".tournament-card");

    cards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// CHAT FUNCTION

const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatMessages = document.getElementById("chatMessages");

function sendMessage() {

    const messageText = chatInput.value.trim();

    if (messageText === "") {
        return;
    }

    const message = document.createElement("div");
    message.className = "message";

    const username = document.createElement("b");
    username.textContent = "Player One";

    const text = document.createElement("p");
    text.textContent = messageText;

    message.appendChild(username);
    message.appendChild(text);

    chatMessages.appendChild(message);

    chatInput.value = "";

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// COUNTDOWN TIMER

let countdownTime = Date.now() + (
    (3 * 24 * 60 * 60) +
    (19 * 60 * 60) +
    (54 * 60)
) * 1000;

function updateCountdown() {

    const now = Date.now();

    let difference = countdownTime - now;

    if (difference < 0) {
        difference = 0;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// SIDEBAR NAVIGATION

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// IMAGE PREVIEW

const gameImages = document.querySelectorAll(".game-art");

const imageModal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");

gameImages.forEach(function(image) {

    image.addEventListener("click", function() {

        modalImage.src = image.src;

        imageModal.classList.add("active");

    });

});

closeModal.addEventListener("click", function() {

    imageModal.classList.remove("active");

});

imageModal.addEventListener("click", function(event) {

    if (event.target === imageModal) {
        imageModal.classList.remove("active");
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        imageModal.classList.remove("active");
    }

});


// IMAGE ERROR HANDLING

const allImages = document.querySelectorAll("img");

allImages.forEach(function(image) {

    image.addEventListener("error", function() {

        image.style.display = "none";

        if (image.classList.contains("game-art")) {
            image.parentElement.style.background =
                "linear-gradient(135deg, #7024ff, #141521)";
        }

    });

});

// DISPLAY LOGGED-IN PLAYER
const playerName = sessionStorage.getItem("playerName");

const usernameElement = document.getElementById("dashboardUsername");

if (usernameElement && playerName) {
    usernameElement.textContent = playerName;
}

// LOGOUT
function logout() {
    sessionStorage.clear();
    window.location.href = "login.html";
}

console.log("GameZone Dashboard Loaded Successfully!");
