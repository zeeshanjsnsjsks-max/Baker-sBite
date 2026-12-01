
const signupForm = document.getElementById("signupForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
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

// SIGN UP VALIDATION
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const terms = document.getElementById("terms").checked;

    if (!fullName || !email || !phone || !password.value || !confirmPassword.value) {
        showMessage("Please fill in all fields.", "red");
        return;
    }

    if (password.value.length < 8) {
        showMessage("Password must be at least 8 characters.", "red");
        return;
    }

    if (password.value !== confirmPassword.value) {
        showMessage("Passwords do not match.", "red");
        return;
    }

    if (!terms) {
        showMessage("Please accept the Terms & Conditions.", "red");
        return;
    }

    showMessage("Account form completed successfully!", "green");

    signupForm.reset();
});

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
