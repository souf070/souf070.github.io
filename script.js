const welcomeBtn = document.getElementById("welcomeBtn");
const contactForm = document.getElementById("contactForm");

welcomeBtn.addEventListener("click", () => {
    alert("Welkom op mijn portfolio website!");
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    document.getElementById("melding").innerHTML = `
        <div class="alert alert-success">
            Bedankt voor je bericht!
        </div>
    `;

    contactForm.reset();
});

window.addEventListener("load", () => {
    console.log("Portfolio succesvol geladen.");
});