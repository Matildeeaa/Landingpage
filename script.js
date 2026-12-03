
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

nextButton.addEventListener("click", () => {
    benefitsList.scrollBy({
        left: 293,
        behavior: "smooth"
    });
});

prevButton.addEventListener("click", () => {
    benefitsList.scrollBy({
        left: -293,
        behavior: "smooth"
    });
});
