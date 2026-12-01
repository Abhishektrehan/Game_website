const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const authMessage = document.getElementById("authMessage");

showRegister.addEventListener("click", function(event) {

    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    authMessage.textContent = "";

});

showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");

    authMessage.textContent = "";

});

const passwordButtons =
    document.querySelectorAll(".toggle-password");

passwordButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const inputId = button.dataset.target;

        const passwordInput =
            document.getElementById(inputId);

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            button.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            button.textContent = "Show";

        }

    });

});

const register = document.getElementById("register");

register.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("registerUsername").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    if (password.length < 8) {

        authMessage.textContent =
            "Password must contain at least 8 characters.";

        return;

    }


    if (password !== confirmPassword) {

        authMessage.textContent =
            "Passwords do not match!";

        return;

    }


    authMessage.textContent =
        "Registration successful! Welcome " + username + "!";

    // DEMO ONLY: Save username, not password.

    sessionStorage.setItem("playerName", username);
    sessionStorage.setItem("playerEmail", email);

    setTimeout(function() {

        window.location.href = "index.html";

    }, 1500);

});

const login = document.getElementById("login");

login.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    if (password.length < 8) {

        authMessage.textContent =
            "Please enter a valid password.";

        return;

    }

    sessionStorage.setItem("playerEmail", email);
    sessionStorage.setItem("playerName", "Player One");

    authMessage.textContent =
        "Login successful! Redirecting...";

    setTimeout(function() {

        window.location.href = "index.html";

    }, 1000);

});

document.getElementById("forgotPassword")
    .addEventListener("click", function(event) {

        event.preventDefault();

        authMessage.textContent =
            "Password recovery will be available soon.";

    });


console.log("GameZone Authentication Loaded!");
