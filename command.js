const passwordCheck = () => {
    // fetches the email and password
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === "bgathecere@gmail.com" && password.length === 16) {
        alert('Login successful');
        // change the page to dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid email or password');
    }

    // change the color of the submit button
    const submitButton = document.getElementById('submit');
    submitButton.style.backgroundColor = "green";
}