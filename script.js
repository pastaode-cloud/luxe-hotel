
console.log("LUXE HOTEL - Website Loaded Successfully");

document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to LUXE HOTEL!");
});

// BOOKING FORM VALIDATION

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();
    const guestPhone = document.getElementById("guestPhone").value.trim();
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const roomType = document.getElementById("roomType").value;

    // CHECK DATES

    if (new Date(checkOut) <= new Date(checkIn)) {
        alert("تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول!");
        return;
    }

    // SUCCESS MESSAGE

    alert(
        "تم استلام طلبك التجريبي بنجاح!\n\n" +
        "الاسم: " + guestName + "\n" +
        "رقم الهاتف: " + guestPhone + "\n" +
        "نوع الغرفة: " + roomType
    );

    bookingForm.reset();

});

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".section-heading, .room-card, .service-card, .contact-info, .booking-form, .footer-content"
);

revealElements.forEach((element, index) => {
    element.classList.add("reveal-item");

    if (element.classList.contains("room-card") ||
        element.classList.contains("service-card")) {
        element.classList.add("delay-" + ((index % 3) + 1));
    }
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

/* BACK TO TOP FUNCTION */

const backToTop = document.getElementById("backToTop");

// SHOW BUTTON WHEN SCROLLING

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTop.classList.add("show-button");
    } else {
        backToTop.classList.remove("show-button");
    }

});

// SCROLL TO TOP

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



/* GALLERY LIGHTBOX - IMAGE NAVIGATION */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");
let currentImageIndex = 0;


// SHOW IMAGE WITH FADE EFFECT
function showImage(index) {
    currentImageIndex = index;

    const img = galleryItems[currentImageIndex].querySelector("img");

    lightboxImage.style.opacity = "0";

    setTimeout(() => {
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        lightboxCounter.textContent =
            (currentImageIndex + 1) + " / " + galleryItems.length;

        lightboxImage.style.opacity = "1";
    }, 200);
}


// OPEN LIGHTBOX
galleryItems.forEach((item, index) => {
    item.addEventListener("click", function() {
        showImage(index);

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// NEXT IMAGE
lightboxNext.addEventListener("click", function() {
    const nextIndex =
        (currentImageIndex + 1) % galleryItems.length;

    showImage(nextIndex);
});

// PREVIOUS IMAGE
lightboxPrev.addEventListener("click", function() {
    const prevIndex =
        (currentImageIndex - 1 + galleryItems.length) %
        galleryItems.length;

    showImage(prevIndex);
});

// CLOSE LIGHTBOX
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

// CLOSE BUTTON
lightboxClose.addEventListener("click", closeLightbox);

// CLICK OUTSIDE IMAGE
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// KEYBOARD CONTROLS
document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        lightboxNext.click();
    }

    if (event.key === "ArrowLeft") {
        lightboxPrev.click();
    }
});

/* LIGHTBOX SWIPE SUPPORT */

let touchStartX = 0;
let touchEndX = 0;

const swipeThreshold = 50;

// START SWIPE
lightboxImage.addEventListener("touchstart", function(event) {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

// END SWIPE
lightboxImage.addEventListener("touchend", function(event) {
    touchEndX = event.changedTouches[0].screenX;

    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < swipeThreshold) {
        return;
    }

    if (swipeDistance < 0) {
        // SWIPE LEFT - NEXT IMAGE
        lightboxNext.click();
    } else {
        // SWIPE RIGHT - PREVIOUS IMAGE
        lightboxPrev.click();
    }
}, { passive: true });

/* AUTOMATIC ROOM PRICE */

const roomTypeSelect = document.getElementById("roomType");
const selectedRoomPrice = document.getElementById("selectedRoomPrice");

const roomPrices = {
    "Royal Suite": 250000,
    "Deluxe Room": 150000,
    "Classic Room": 100000
};

roomTypeSelect.addEventListener("change", function() {

    const selectedRoom = this.value;

    if (selectedRoom === "") {
        selectedRoomPrice.textContent =
            "اختر نوع الغرفة لمعرفة السعر";
        return;
    }

    const price = roomPrices[selectedRoom];

    selectedRoomPrice.textContent =
        "سعر الليلة: " +
        price.toLocaleString("en-US") +
        " IQD";

});

/* LUXE HOTEL PRELOADER */

window.addEventListener("load", function() {

    const preloader = document.getElementById("preloader");

    setTimeout(function() {
        preloader.classList.add("hide");

        setTimeout(function() {
            preloader.remove();
        }, 1000);

    }, 1800);

});
