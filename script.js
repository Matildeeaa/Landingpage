
// PRODUKT CAROUSEL

const carousel = document.querySelector(".produkt-carousel");

const spor = carousel.querySelector(".carousel-spor");

const forrige = carousel.querySelector(".carousel-forrige");

const naeste = carousel.querySelector(".carousel-naeste");


naeste.addEventListener("click", () => {
    spor.scrollBy({
        left: spor.clientWidth,
        behavior: "smooth"
    });
});


forrige.addEventListener("click", () => {
    spor.scrollBy({
        left: -spor.clientWidth,
        behavior: "smooth"
    });
});


const hoejtalerBillede = document.getElementById("hoejtaler-billede");
const farveKnapper = document.querySelectorAll(".farve-knap");

farveKnapper.forEach(knap => {

    knap.addEventListener("click", function() {

        hoejtalerBillede.src = this.dataset.image;

        farveKnapper.forEach(farve => {
            farve.classList.remove("aktiv");
            farve.setAttribute("aria-pressed", "false");
        });

        this.classList.add("aktiv");
        this.setAttribute("aria-pressed", "true");

    });

});

// Farvevalg på højttaler 
// Finder alle farveknapperne
const buttons = document.querySelectorAll(".farve");

// Finder højttalerbilledet
const speaker = document.querySelector("#speaker");

// Finder teksten med farvenavnet
const colorName = document.querySelector("#color-name");

// Gør alle farveknapperne klikbare
buttons.forEach(button => {

  button.addEventListener("click", () => {

    // Fjerner markeringen fra alle cirkler
    buttons.forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    // Markerer den valgte cirkel
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Skifter højttalerbilledet
    speaker.src = button.dataset.image;

    // Skifter farvenavnet
    colorName.textContent = button.dataset.name;

    // Opdaterer billedets beskrivelse
    speaker.alt = "Lumina One i " + button.dataset.name;

  });

});


