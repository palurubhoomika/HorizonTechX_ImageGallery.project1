const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.querySelector(".lightbox");

const lightboxImage = document.querySelector(".lightbox-image");

const closeBtn = document.querySelector(".close");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let currentImage = 0;

/* Open Lightbox */

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImage.src = img.src;

        currentImage = index;

    });

});

/* Close Lightbox */

closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

/* Next Button */

nextBtn.addEventListener("click", () => {

    currentImage++;

    if (currentImage >= galleryImages.length) {
        currentImage = 0;
    }

    lightboxImage.src = galleryImages[currentImage].src;

});

/* Previous Button */

prevBtn.addEventListener("click", () => {

    currentImage--;

    if (currentImage < 0) {
        currentImage = galleryImages.length - 1;
    }

    lightboxImage.src = galleryImages[currentImage].src;

});

/* Filter Images */

function filterImages(category) {

    const images = document.querySelectorAll(".gallery img");

    images.forEach((img) => {

        if (category === "all") {

            img.style.display = "block";

        } else if (img.classList.contains(category)) {

            img.style.display = "block";

        } else {

            img.style.display = "none";

        }

    });

}

/* Keyboard Support */

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft") {

        prevBtn.click();

    }

});