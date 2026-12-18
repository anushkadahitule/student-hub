
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const authMessage = document.getElementById("authMessage");

// STUDENT REGISTRATION
registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    try {
        const response = await fetch("https://student-hub-wmil.onrender.com/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        authMessage.textContent = data.message ||
            (response.ok ? "Registration successful!" : "Registration failed.");

        if (response.ok) {
            registerForm.reset();
        }

    } catch (error) {
        authMessage.textContent = "Unable to connect to the server.";
        console.error(error);
    }
});

// STUDENT LOGIN
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch("https://student-hub-wmil.onrender.com/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        authMessage.textContent = data.message ||
            (response.ok ? "Login successful!" : "Login failed.");

        if (response.ok) {
            loginForm.reset();
        }

    } catch (error) {
        authMessage.textContent = "Unable to connect to the server.";
        console.error(error);
    }
});
