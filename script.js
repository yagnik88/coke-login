const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (email && password.length >= 6) {
        message.style.color = "green";
        message.textContent = "Login successful! Welcome to Coca-Cola.";
    } 
    else {
        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters.";
    }

});