// =============================
// ACTIVE NAVBAR AUTO HIGHLIGHT
// =============================

const currentPage = window.location.pathname.split("/").pop();

// get all nav links
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

// remove active from all first
navLinks.forEach(link => {
    link.classList.remove("active");
});

// set active based on page
navLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
        link.classList.add("active");
    }

});

// default for home (when / or empty)
if (currentPage === "" || currentPage === "index.html") {
    document.querySelector('a[href="index.html"]')?.classList.add("active");
}

// PRODUCT IMAGE DATA
// =============================

const images = [
    "assets/img/big1.jpg",
    "assets/img/big2.jpg",
    "assets/img/big3.jpg",
    "assets/img/big4.jpg"
];

let currentIndex = 0;


// =============================
// DOM ELEMENTS
// =============================

const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb-img");

const minusBtn = document.querySelector(".qty-minus");
const plusBtn = document.querySelector(".qty-plus");
const qtyInput = document.querySelector(".qty-input");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.querySelector(".lightbox-close");
const nextBtn = document.querySelector(".lightbox-next");
const prevBtn = document.querySelector(".lightbox-prev");


// =============================
// THUMBNAIL ACTIVE STATE
// =============================

function setActiveThumb(index) {
    thumbs.forEach((img, i) => {
        img.classList.remove("active");
        if (i === index) {
            img.classList.add("active");
        }
    });
}


// =============================
// CHANGE MAIN IMAGE
// =============================

function changeImage(index) {
    if (!mainImage) return;

    currentIndex = index;
    mainImage.src = images[index];

    setActiveThumb(index);
}


// =============================
// INIT FIRST ACTIVE THUMB
// =============================

if (mainImage) {
    setActiveThumb(0);
}


// =============================
// QUANTITY SYSTEM
// =============================

if (minusBtn && plusBtn && qtyInput) {

    minusBtn.addEventListener("click", () => {
        let value = parseInt(qtyInput.value) || 1;

        if (value > 1) {
            qtyInput.value = value - 1;
        }
    });

    plusBtn.addEventListener("click", () => {
        let value = parseInt(qtyInput.value) || 1;
        qtyInput.value = value + 1;
    });
}


// =============================
// LIGHTBOX OPEN
// =============================

function openLightbox(index = 0) {
    if (!lightbox || !lightboxImg) return;

    currentIndex = index;
    lightboxImg.src = images[currentIndex];
    lightbox.classList.add("show");
}


// =============================
// LIGHTBOX CLOSE
// =============================

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("show");
}


// =============================
// LIGHTBOX NEXT
// =============================

function nextImage() {
    if (!lightboxImg) return;

    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex];
}


// =============================
// LIGHTBOX PREVIOUS
// =============================

function prevImage() {
    if (!lightboxImg) return;

    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex];
}


// =============================
// EVENT BINDINGS
// =============================

// Main image click → open lightbox
if (mainImage) {
    mainImage.addEventListener("click", () => openLightbox(currentIndex));
}

// Close button
if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
}

// Background click close
if (lightbox) {
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

// Next / Prev buttons
if (nextBtn) nextBtn.addEventListener("click", nextImage);
if (prevBtn) prevBtn.addEventListener("click", prevImage);


// =============================
// KEYBOARD SUPPORT
// =============================

document.addEventListener("keydown", (e) => {

    if (!lightbox || !lightbox.classList.contains("show")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
});

if (document.querySelector(".bestSellerSwiper")) {

    new Swiper(".bestSellerSwiper", {
        slidesPerView: 2,
        spaceBetween: 15,

        breakpoints: {
            768: {
                slidesPerView: 3
            },
            992: {
                slidesPerView: 4
            }
        }
    });

}
// =============================
// Payment
// =============================

const radios = document.querySelectorAll('input[name="payment"]');

const paymentInfo = document.getElementById("paymentInfo");
const bkashInfo = document.getElementById("bkashInfo");
const nagadInfo = document.getElementById("nagadInfo");

if (paymentInfo && bkashInfo && nagadInfo && radios.length > 0) {

    radios.forEach(radio => {

        radio.addEventListener("change", function () {

            paymentInfo.classList.add("d-none");
            bkashInfo.classList.add("d-none");
            nagadInfo.classList.add("d-none");

            if (this.value === "bkash") {
                paymentInfo.classList.remove("d-none");
                bkashInfo.classList.remove("d-none");
            }

            if (this.value === "nagad") {
                paymentInfo.classList.remove("d-none");
                nagadInfo.classList.remove("d-none");
            }

        });

    });

}