
/* =========================
   1. NAVBAR TOGGLE
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


/* =========================
   2. SCROLL ANIMATION
========================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


/* =========================
   3. WHATSAPP CONFIGURATION
========================= */

// Replace with the bakery owner's WhatsApp number.
// Include country code, without + or spaces.

const whatsappNumber = "910000000000";

// Replace with the bakery's Instagram URL.

const instagramURL = "https://www.instagram.com/";


/* =========================
   4. WHATSAPP LINKS
========================= */

function createWhatsAppLink(message) {

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

}

const defaultMessage = "Hello! I would like to know more about your cakes and products.";

const whatsappLinks = [
    document.getElementById("floatingWhatsApp"),
    document.getElementById("footerWhatsApp")
];

whatsappLinks.forEach(link => {

    link.href = createWhatsAppLink(defaultMessage);

});


/* =========================
   5. INSTAGRAM LINK
========================= */

document.getElementById("instagramLink").href = instagramURL;


/* =========================
   6. ORDER FORM
========================= */

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const cakeType = document.getElementById("cakeType").value;

    const date = document.getElementById("deliveryDate").value;

    const message = document.getElementById("cakeMessage").value.trim();


    if (!name || !phone || !cakeType || !date || !message) {

        alert("Please complete all the fields.");
        return;

    }


    // Validate phone number

    if (!/^[0-9+\s-]{10,15}$/.test(phone)) {

        alert("Please enter a valid phone number.");
        return;

    }


    // Build WhatsApp enquiry

    const whatsappMessage = `
Hello The Sugar Studio!

I would like to enquire about an order.

Name: ${name}

Phone: ${phone}

Cake / Product: ${cakeType}

Required Date: ${date}

Requirements:
${message}

Please share the details. Thank you!
    `;


    const whatsappURL = createWhatsAppLink(whatsappMessage);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


/* =========================
   7. PREVENT PAST DATES
========================= */

const dateInput = document.getElementById("deliveryDate");

const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;


/* =========================
   8. DYNAMIC COPYRIGHT YEAR
========================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
