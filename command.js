const passwordCheck = () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === "bgathecere@gmail.com" && password.length === 16) {
        alert('Login successful');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid email or password');
    }

    const submitButton = document.getElementById('submit');
    submitButton.style.backgroundColor = "green";
}