document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let message = document.getElementById('message').value.trim();
    let status = document.getElementById('status');

    if (name && email && message) {
        status.textContent = "Message Sent Successfully!";
        status.style.color = "green";

        // Clear form
        this.reset();
    } else {
        status.textContent = "Please fill all fields!";
        status.style.color = "red";
    }
});