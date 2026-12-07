
document.addEventListener("DOMContentLoaded", () => {

    // Temporary frontend demonstration only.
    // Replace LocalStorage authentication with a secure backend before deployment.

    const USERS_KEY = "accesshub_users";
    const SESSION_KEY = "accesshub_current_user";

    // Get registered users
    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch {
            return [];
        }
    }

    // Save registered users
    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    // Display messages
    function showMessage(elementId, message, type) {
        const element = document.getElementById(elementId);

        if (!element) return;

        element.textContent = message;
        element.className = `form-message ${type}`;
    }

    // Password visibility
    document.querySelectorAll(".toggle-password").forEach(button => {
        button.addEventListener("click", () => {
            const input = document.getElementById(button.dataset.target);

            if (!input) return;

            const isPassword = input.type === "password";

            input.type = isPassword ? "text" : "password";
            button.textContent = isPassword ? "Hide" : "Show";
        });
    });

    // REGISTRATION
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim().toLowerCase();
            const password = document.getElementById("registerPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (!name || !email || !password || !confirmPassword) {
                showMessage("registerMessage", "Please complete all fields.", "error");
                return;
            }

            if (password.length < 8) {
                showMessage("registerMessage", "Password must contain at least 8 characters.", "error");
                return;
            }

            if (password !== confirmPassword) {
                showMessage("registerMessage", "Passwords do not match.", "error");
                return;
            }

            const users = getUsers();

            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                showMessage("registerMessage", "This email is already registered.", "error");
                return;
            }

            const newUser = {
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);
            saveUsers(users);

            showMessage(
                "registerMessage",
                "Account created successfully! Redirecting to login...",
                "success"
            );

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1200);
        });
    }

    // LOGIN
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        // If already logged in, open dashboard
        if (localStorage.getItem(SESSION_KEY)) {
            window.location.replace("index.html");
            return;
        }

        loginForm.addEventListener("submit", event => {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;

            const users = getUsers();

            const user = users.find(
                item => item.email === email && item.password === password
            );

            if (!user) {
                showMessage(
                    "loginMessage",
                    "Incorrect email or password. Please try again.",
                    "error"
                );
                return;
            }

            // Save current login session
            localStorage.setItem(
                SESSION_KEY,
                JSON.stringify({
                    name: user.name,
                    email: user.email
                })
            );

            showMessage("loginMessage", "Login successful! Redirecting...", "success");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 700);
        });
    }

    // DASHBOARD PROTECTION
    const isDashboard = document.body.classList.contains("dashboard-page");

    if (isDashboard) {
        let currentUser;

        try {
            currentUser = JSON.parse(localStorage.getItem(SESSION_KEY));
        } catch {
            currentUser = null;
        }

        if (!currentUser || !currentUser.email) {
            window.location.replace("login.html");
            return;
        }

        // Display logged-in user information
        const welcomeName = document.getElementById("welcomeName");
        const accountName = document.getElementById("accountName");
        const accountEmail = document.getElementById("accountEmail");
        const sidebarName = document.getElementById("sidebarName");
        const sidebarAvatar = document.getElementById("sidebarAvatar");
        const topAvatar = document.getElementById("topAvatar");

        if (welcomeName) welcomeName.textContent = currentUser.name;
        if (accountName) accountName.textContent = currentUser.name;
        if (accountEmail) accountEmail.textContent = currentUser.email;
        if (sidebarName) sidebarName.textContent = currentUser.name;

        const initial = currentUser.name.charAt(0).toUpperCase();

        if (sidebarAvatar) sidebarAvatar.textContent = initial;
        if (topAvatar) topAvatar.textContent = initial;

        // Logout
        const logoutButton = document.getElementById("logoutButton");

        if (logoutButton) {
            logoutButton.addEventListener("click", () => {
                localStorage.removeItem(SESSION_KEY);
                window.location.replace("login.html");
            });
        }
    }

});
