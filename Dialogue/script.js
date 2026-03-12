const main_btn = document.getElementById("button");
const modal_container = document.getElementById("container");
const main_modal = document.getElementById("dialogue");
const login_btn = document.querySelector(".active-btn");
const errorBox = document.getElementById("error-message");
const loginForm = document.querySelector("form");

main_btn.addEventListener("click", showDailogue);
modal_container.addEventListener("click", closeDailogue);
loginForm.addEventListener("submit", handleLogin);


function showDailogue() {
    modal_container.classList.add("show");
}

function closeDailogue(e) {
    if (e.target === modal_container) modal_container.classList.remove("show");
}

function handleLogin(e) {
    e.preventDefault();

    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData.entries())

    if (!data.email || !data.password) {
        showError("Please fill in all fields.");
        return;
    }

    errorBox.textContent = "";
    updateSuccess(e);
}

function updateSuccess(e) {
    main_modal.innerHTML = `
        <h1>Success!</h1>
        <p style="text-align: center; margin-bottom: 20px;">
            You have successfully logged in.
        </p>
        <button id="close-success" style="width: 100%; padding: 10px; border-radius: 30px; border: none; background: #333; color: white; cursor: pointer;">
            Go to Dashboard
        </button>
    `;

    const dashboard_btn = document.getElementById("close-success");
    dashboard_btn.addEventListener("click", (e) => {
        window.location.reload();
        modal_container.classList.remove("show");
    })
    setTimeout(() => {
        if (e.target === modal_container) modal_container.classList.remove("show");
    }, 2000);
}

function showError(message) {
    errorBox.textContent = message;

    errorBox.style.marginBottom = "10px";
    main_modal.style.animation = "shake 0.3s ease";
    setTimeout(() => main_modal.style.animation = "", 300)
}