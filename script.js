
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
