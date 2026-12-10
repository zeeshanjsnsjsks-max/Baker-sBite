
const signupForm = document.getElementById("signupForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const message = document.getElementById("message");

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

// SHOW / HIDE CONFIRM PASSWORD
document.getElementById("toggleConfirmPassword").addEventListener("click", function () {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        confirmPassword.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
    }
});

// SIGNUP VALIDATION
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    document.querySelectorAll(".error-text").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll(".input-box").forEach(box => {
        box.classList.remove("invalid");
    });

    message.textContent = "";
    message.className = "";

    // NAME
    if (!fullName.value.trim()) {
        showError(fullName, "nameError", "Please enter your full name.");
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(fullName.value.trim())) {
        showError(fullName, "nameError", "Name should contain letters only.");
        isValid = false;
    }

    // EMAIL
    if (!email.value.trim()) {
        showError(email, "emailError", "Please enter your email address.");
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError(email, "emailError", "Please enter a valid email address.");
        isValid = false;
    }

    // PHONE
    if (!phone.value.trim()) {
        showError(phone, "phoneError", "Please enter your phone number.");
        isValid = false;
    } else if (!/^\+?\d{10,15}$/.test(phone.value.trim())) {
        showError(phone, "phoneError", "Please enter a valid phone number.");
        isValid = false;
    }

    // PASSWORD
    if (!password.value) {
        showError(password, "passwordError", "Please enter a password.");
        isValid = false;
    } else if (password.value.length < 8) {
        showError(password, "passwordError", "Password must be at least 8 characters.");
        isValid = false;
    }

    // CONFIRM PASSWORD
    if (!confirmPassword.value) {
        showError(confirmPassword, "confirmPasswordError", "Please confirm your password.");
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "confirmPasswordError", "Passwords do not match.");
        isValid = false;
    }

    // TERMS
    if (!terms.checked) {
        document.getElementById("termsError").textContent =
            "Please accept the Terms & Conditions.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        message.textContent = "Account form completed successfully!";
        message.classList.add("success");

        signupForm.reset();

        password.type = "password";
        confirmPassword.type = "password";

        document.getElementById("togglePassword").classList.replace(
            "fa-eye-slash", "fa-eye"
        );

        document.getElementById("toggleConfirmPassword").classList.replace(
            "fa-eye-slash", "fa-eye"
        );
    }
});

// ERROR FUNCTION
function showError(input, errorId, errorMessage) {
    document.getElementById(errorId).textContent = errorMessage;

    input.closest(".input-box").classList.add("invalid");
}

// CLEAR ERRORS WHILE TYPING
[fullName, email, phone, password, confirmPassword].forEach(input => {
    input.addEventListener("input", function () {
        const errorId = {
            fullName: "nameError",
            email: "emailError",
            phone: "phoneError",
            password: "passwordError",
            confirmPassword: "confirmPasswordError"
        }[this.id];

        document.getElementById(errorId).textContent = "";
        this.closest(".input-box").classList.remove("invalid");

        message.textContent = "";
        message.className = "";
    });
});

// CLEAR TERMS ERROR
terms.addEventListener("change", function () {
    document.getElementById("termsError").textContent = "";
});
