const cards = document.querySelectorAll('.card');

const lightbox = document.createElement("div");
lightbox.classList.add("lightbox-bg");
lightbox.innerHTML = `<img class="lightbox-img">`;
document.body.appendChild(lightbox);

const tampilkanNama = (card) => {
    const caption = card.querySelector("p");
 
    caption.style.display = "block";

    setTimeout(() => {
        caption.style.opacity = "1";
    }, 20);
};

const tambahHoverEfek = (card) => {
    card.addEventListener("mouseenter", () => {
        card.classList.add("hover-aktif");
    });
    card.addEventListener("mouseleave", () => {
        card.classList.remove("hover-aktif");
    });
};

for (const card of cards) {

    card.addEventListener("click", () => {

        tampilkanNama(card);

        const img = card.querySelector("img").src;
        const lightboxImg = document.querySelector(".lightbox-img");
        lightboxImg.src = img;
        lightbox.style.display = "flex";
    });

    tambahHoverEfek(card);
}

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});
