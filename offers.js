
const offerForm = document.getElementById("offerForm");

offerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("offerEmail").value.trim();
    const message = document.getElementById("formMessage");

    if (email === "") {
        message.textContent = "Please enter your email address.";
        return;
    }

    message.textContent = "Thank you! You are on our special offers list.";

    offerForm.reset();

});
