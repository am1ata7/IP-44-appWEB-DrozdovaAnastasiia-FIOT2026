const accountDialog = document.querySelector("#account-dialog");
const accountForm = document.querySelector("#account-form");
const accountSession = document.querySelector("#account-session");
const usernameInput = document.querySelector("#forum-username");
const passwordInput = document.querySelector("#forum-password");
const accountError = document.querySelector("#account-error");
const forumSignIn = document.querySelector("#forum-sign-in");
const forumStatus = document.querySelector("#forum-status");
const impressionForm = document.querySelector("#impression-form");
const impression = document.querySelector("#impression");
const postsList = document.querySelector("#forum-posts");

// Навчальний обліковий запис. Дані зберігаються у поточній вкладці.
const demoUsername = "ScentLover";
const demoPassword = "Sillage2026";
let signedIn = sessionStorage.getItem("sillage-user") === demoUsername;
const posts = JSON.parse(sessionStorage.getItem("sillage-posts") || "[]");

function updateForum() {
    accountForm.hidden = signedIn;
    accountSession.hidden = !signedIn;
    forumSignIn.hidden = signedIn;
    impressionForm.hidden = !signedIn;

    if (signedIn) {
        forumStatus.textContent = "Signed in as " + demoUsername + ".";
        document.querySelector("#account-greeting").textContent = "Welcome, " + demoUsername + "!";
    } else {
        forumStatus.textContent = "Sign in to post a fragrance impression.";
    }
}

function renderPosts() {
    postsList.textContent = "";
    for (const text of posts) {
        const post = document.createElement("li");
        const author = document.createElement("strong");
        author.textContent = demoUsername + ": ";
        post.append(author, text);
        postsList.append(post);
    }
}

function clearAccountError() {
    accountError.textContent = "";
    usernameInput.removeAttribute("aria-invalid");
    passwordInput.removeAttribute("aria-invalid");
}

function showAccountError(message, input) {
    accountError.textContent = message;
    input.setAttribute("aria-invalid", "true");
    input.focus();
}

function openAccount() {
    accountDialog.showModal();
    if (signedIn) {
        document.querySelector("#account-sign-out").focus();
    } else {
        usernameInput.focus();
    }
}

document.querySelector("#account-button").addEventListener("click", openAccount);
forumSignIn.addEventListener("click", openAccount);

document.querySelector("#account-cancel").addEventListener("click", function () {
    accountDialog.close();
});

document.querySelector("#account-close").addEventListener("click", function () {
    accountDialog.close();
});

accountDialog.addEventListener("close", function () {
    accountForm.reset();
    clearAccountError();
});

accountForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearAccountError();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        showAccountError("Enter a username with 3–20 letters, digits or underscores.", usernameInput);
    } else if (password.trim().length < 8) {
        showAccountError("Enter a password with at least 8 characters.", passwordInput);
    } else if (username !== demoUsername || password !== demoPassword) {
        showAccountError("The username or password is incorrect.", passwordInput);
    } else {
        sessionStorage.setItem("sillage-user", username);
        signedIn = true;
        accountDialog.close();
        updateForum();
        impression.focus();
    }
});

document.querySelector("#account-sign-out").addEventListener("click", function () {
    sessionStorage.removeItem("sillage-user");
    signedIn = false;
    impressionForm.reset();
    impression.setCustomValidity("");
    accountDialog.close();
    updateForum();
    forumSignIn.focus();
});

impression.addEventListener("input", function () {
    impression.setCustomValidity("");
});

impressionForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!signedIn) {
        return;
    }

    const text = impression.value.trim();
    if (!text) {
        impression.setCustomValidity("Write an impression before posting.");
        impression.reportValidity();
        return;
    }

    posts.push(text);
    sessionStorage.setItem("sillage-posts", JSON.stringify(posts));
    renderPosts();
    impressionForm.reset();
    forumStatus.textContent = "Your impression was posted.";
});

updateForum();
renderPosts();
