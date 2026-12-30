
// MOBILE MENU
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const menuButton = document.querySelector(".menu-toggle");

    navMenu.classList.toggle("show-menu");

    const isOpen = navMenu.classList.contains("show-menu");
    menuButton.setAttribute("aria-expanded", isOpen);
}

// CLOSE MOBILE MENU ON LINK CLICK
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navMenu").classList.remove("show-menu");
        document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    });
});

// DROPDOWN MENU
document.querySelectorAll(".dropdown > a").forEach(link => {
    link.addEventListener("click", function (e) {
        if (window.innerWidth <= 1000) {
            e.preventDefault();

            const dropdown = this.parentElement;
            dropdown.classList.toggle("open");
        }
    });
});

// IMAGE SLIDER
let currentSlide = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dots button");

function showSlide(index) {
    if (!slides.length) return;

    slides[currentSlide].classList.remove("active");
    dots[currentSlide]?.classList.remove("active-dot");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide]?.classList.add("active-dot");
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// AUTOMATIC SLIDER
let sliderInterval = setInterval(() => {
    changeSlide(1);
}, 5000);

// PAUSE SLIDER ON HOVER
const slider = document.querySelector(".slider");

slider?.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
});

slider?.addEventListener("mouseleave", () => {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
});

// ADMISSION FORM
const admissionForm = document.getElementById("admissionForm");
const formMessage = document.getElementById("formMessage");

admissionForm?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const course = document.getElementById("studentCourse").value;

    formMessage.className = "";

    if (!name || !phone || !email || !course) {
        formMessage.textContent = "Please fill in all required fields.";
        formMessage.classList.add("error");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        formMessage.textContent = "Please enter a valid 10-digit mobile number.";
        formMessage.classList.add("error");
        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your enquiry has been validated successfully.";

    formMessage.classList.add("success");

    admissionForm.reset();
});
