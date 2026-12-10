
const loginForm = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

// DEMO LOGIN CREDENTIALS
const correctEmail = "user@gmail.com";
const correctPassword = "12345678";

// SHOW / HIDE PASSWORD
document.getElementById("togglePassword").addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
    }

});

// LOGIN VALIDATION
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    // CLEAR PREVIOUS ERRORS
    document.querySelectorAll(".error-text").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll(".input-box").forEach(box => {
        box.classList.remove("invalid");
    });

    message.textContent = "";
    message.className = "";

    // EMAIL VALIDATION
    if (!email.value.trim()) {

        showError(email, "emailError", "Please enter your email address.");
        isValid = false;

    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {

        showError(email, "emailError", "Please enter a valid email address.");
        isValid = false;

    }

    // PASSWORD VALIDATION
    if (!password.value) {

        showError(password, "passwordError", "Please enter your password.");
        isValid = false;

    } else if (password.value.length < 8) {

        showError(password, "passwordError", "Password must be at least 8 characters.");
        isValid = false;

    }

    // CHECK LOGIN CREDENTIALS
    if (!isValid) {
        message.textContent = "Please correct the highlighted fields.";
        message.classList.add("error");
        return;
    }

    if (
        email.value.trim().toLowerCase() === correctEmail &&
        password.value === correctPassword
    ) {

        message.textContent = "Login successful! Welcome back.";
        message.classList.add("success");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    } else {

        message.textContent = "Invalid email or password. Please try again.";
        message.classList.add("error");

    }

});

// ERROR FUNCTION
function showError(input, errorId, errorMessage) {

    document.getElementById(errorId).textContent = errorMessage;

    input.closest(".input-box").classList.add("invalid");

}

// CLEAR ERRORS WHILE TYPING
[email, password].forEach(input => {

    input.addEventListener("input", function () {

        const errorId = this.id + "Error";

        document.getElementById(errorId).textContent = "";

        this.closest(".input-box").classList.remove("invalid");

        message.textContent = "";
        message.className = "";

    });

});

// FORGOT PASSWORD
document.getElementById("forgotPassword").addEventListener("click", function (event) {

    event.preventDefault();

    message.textContent = "Please contact customer support to reset your password.";
    message.classList.add("error");

});
