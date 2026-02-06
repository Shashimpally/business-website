const form = document.getElementById("contactForm");

if (form) {

    const messageBox = document.getElementById("formMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Reset message
        messageBox.textContent = "";

        // Empty field validation
        if (name === "" || email === "" || message === "") {
            messageBox.textContent = "All fields are required.";
            messageBox.style.color = "red";
            return;
        }

        // Email validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!emailPattern.test(email)) {
            messageBox.textContent = "Please enter a valid email address.";
            messageBox.style.color = "red";
            return;
        }

        // Success message
        messageBox.textContent = "Form submitted successfully!";
        messageBox.style.color = "green";

        form.reset();
    });
}
