// SIGNUP FUNCTION

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get data from HTML inputs

        let name = document.getElementById("signupName").value;
        let email = document.getElementById("signupEmail").value;
        let password = document.getElementById("signupPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        // Check password

        if (password !== confirmPassword) {

            document.getElementById("signupMessage").innerText =
            "Passwords do not match!";

            return;
        }

        // Get existing users from Local Storage

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Check duplicate email

        let existingUser = users.find(user => user.email === email);

        if (existingUser) {

            document.getElementById("signupMessage").innerText =
            "Email already registered!";

            return;
        }

        // Create user object

        let newUser = {
            name: name,
            email: email,
            password: password
        };

        // Save user

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        document.getElementById("signupMessage").innerText =
        "Signup successful! Please login.";

        signupForm.reset();

    });

}


// LOGIN FUNCTION

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get login data from HTML

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        // Get registered users

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Match login credentials

        let loginUser = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (loginUser) {

            // Save logged-in user

            localStorage.setItem("loggedInUser", JSON.stringify(loginUser));

            // Open dashboard

            window.location.href = "dashboard.html";

        } else {

            document.getElementById("loginMessage").innerText =
            "Invalid Email or Password!";

        }

    });

}


// DASHBOARD FUNCTION

const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {

    let loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    if (!loggedInUser) {

        window.location.href = "index.html";

    } else {

        welcomeUser.innerText =
        "Welcome, " + loggedInUser.name;

    }

}


// LOGOUT FUNCTION

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

}
