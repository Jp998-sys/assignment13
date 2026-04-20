document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("access_token");
    const username = localStorage.getItem("username");
    const welcomeBox = document.getElementById("welcome-box");
    const errorMessage = document.getElementById("error-message");
    const dashboardText = document.getElementById("dashboard-text");
    const logoutLink = document.getElementById("logout-link");

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove("hidden");
    }

    if (!token) {
        window.location.href = "/login-page";
        return;
    }

    welcomeBox.textContent = `Welcome, ${username || "User"}! You are successfully logged in.`;
    welcomeBox.classList.remove("hidden");
    dashboardText.textContent = "Your JWT is stored in localStorage, and this page is protected by checking for that token.";

    logoutLink.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem("access_token");
        localStorage.removeItem("username");
        localStorage.removeItem("email");
        window.location.href = "/login-page";
    });
});