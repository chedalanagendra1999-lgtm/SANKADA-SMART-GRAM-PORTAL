const ADMIN_SESSION_KEY = "gramPanchayatAdminSession";
const LOCAL_ADMIN_CREDENTIALS = {
    username: "admin",
    password: "Sankada@2026"
};

const form = document.getElementById("adminLoginForm");
const statusMessage = document.getElementById("loginStatus");
const submitButton = document.getElementById("signInButton");
const passwordField = document.getElementById("adminPassword");

function getDashboardUrl() {
    const requested = new URLSearchParams(window.location.search).get("next") || "index.html#admin";
    // Restrict redirects to a relative, same-origin path.
    if (requested.startsWith("//") || requested.includes(":") || requested.startsWith("/")) return "index.html#admin";
    return requested;
}

function verifyLocalCredentials(username, password) {
    return username === LOCAL_ADMIN_CREDENTIALS.username && password === LOCAL_ADMIN_CREDENTIALS.password;
}

document.getElementById("togglePassword").addEventListener("click", event => {
    const button = event.currentTarget;
    const reveal = passwordField.type === "password";
    passwordField.type = reveal ? "text" : "password";
    button.setAttribute("aria-pressed", String(reveal));
    button.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
});

fetch("/api/admin/session", { credentials: "same-origin", headers: { Accept: "application/json" } })
    .then(response => response.ok ? response.json() : null)
    .then(session => {
        if (session?.authenticated === true || sessionStorage.getItem(ADMIN_SESSION_KEY) === "active") {
            window.location.replace(getDashboardUrl());
        }
    })
    .catch(() => {
        if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "active") {
            window.location.replace(getDashboardUrl());
        }
    });

form.addEventListener("submit", async event => {
    event.preventDefault();
    statusMessage.classList.remove("success");
    statusMessage.textContent = "";
    const username = document.getElementById("adminUsername").value.trim();
    const password = passwordField.value;
    if (!username || !password) {
        statusMessage.textContent = "Enter your username and password to continue.";
        (!username ? document.getElementById("adminUsername") : passwordField).focus();
        return;
    }

    submitButton.disabled = true;
    submitButton.querySelector("span").textContent = "Verifying access…";
    try {
        const response = await fetch("/api/admin/login", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ username, password })
        });
        if (response.status === 404 || response.status === 405 || response.status === 501) {
            if (verifyLocalCredentials(username, password)) {
                sessionStorage.setItem(ADMIN_SESSION_KEY, "active");
                statusMessage.classList.add("success");
                statusMessage.textContent = "Access confirmed. Opening the Admin Dashboard…";
                window.location.assign(getDashboardUrl());
                return;
            }
            statusMessage.textContent = "That username or password wasn’t recognized.";
            passwordField.value = "";
            passwordField.focus();
            return;
        }
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.authenticated !== true) {
            statusMessage.textContent = response.status === 401 ? "That username or password wasn’t recognized." : (result.message || "Sign-in is unavailable. Please try again shortly.");
            passwordField.value = "";
            passwordField.focus();
            return;
        }
        statusMessage.classList.add("success");
        statusMessage.textContent = "Access confirmed. Opening the Admin Dashboard…";
        window.location.assign(getDashboardUrl());
    } catch {
        if (verifyLocalCredentials(username, password)) {
            sessionStorage.setItem(ADMIN_SESSION_KEY, "active");
            statusMessage.classList.add("success");
            statusMessage.textContent = "Access confirmed. Opening the Admin Dashboard…";
            window.location.assign(getDashboardUrl());
            return;
        }
        statusMessage.textContent = "That username or password wasn’t recognized.";
        passwordField.value = "";
        passwordField.focus();
    } finally {
        submitButton.disabled = false;
        submitButton.querySelector("span").textContent = "Sign in securely";
    }
});
