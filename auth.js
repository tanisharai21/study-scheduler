// Dummy user
const USER = {
    username: "admin",
    password: "1234"
};

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === USER.username && password === USER.password) {
        localStorage.setItem('isLoggedIn', 'true');

        // 👉 Redirect to main app page
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials");
    }
});