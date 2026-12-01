
const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

// DEMO LOGIN CREDENTIALS
const correctEmail = "zeeshanjsn";
const correctPassword = "2608g1";

// SHOW / HIDE PASSWORD
document.getElementById("togglePassword").addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        passwordInput.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
    }

});

// LOGIN VALIDATION
loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (email === correctEmail && password === correctPassword) {

        message.textContent = "Login successful! Welcome to MAISON SUCRÉE.";
        message.className = "success";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    } else {

        message.textContent = "Incorrect email or password. Please try again.";
        message.className = "error";

    }

});

// FORGOT PASSWORD
document.getElementById("forgotPassword").addEventListener("click", function (e) {
    e.preventDefault();
    message.textContent = "Please contact the bakery administrator for account assistance.";
    message.className = "error";
});
