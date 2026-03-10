const passwordCheck = () => {
    // fetches the error message and password
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = '';

    if (password.length < 10) {
        //returns an error message if the password is less than 10 characters
        errorMessage.textContent = 'Password must be at least 10 characters long';
        return false;
    }else{
        errorMessage.textContent = '';
        // change the page to dashboard
        window.location.href = 'dashboard.html';

            // change the color of the submit button
            const submitButton = document.getElementById('submit');
            submitButton.style.backgroundColor = "green";
        }
    };