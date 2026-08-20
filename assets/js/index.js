/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


/* ================= DYNAMIC SERVICES ================= */

const services = [

    {
        icon: "fa-id-card",
        title: "Business Cards",
        description:
            "Premium business cards with elegant finishes that make your first impression memorable."
    },

    {
        icon: "fa-file-lines",
        title: "Brochures & Flyers",
        description:
            "Creative brochures and flyers designed to communicate your brand message clearly."
    },

    {
        icon: "fa-expand",
        title: "Large Format Printing",
        description:
            "High-resolution banners, posters and displays for events, stores and promotions."
    },

    {
        icon: "fa-box-open",
        title: "Packaging",
        description:
            "Custom packaging solutions that combine product protection with beautiful branding."
    },

    {
        icon: "fa-sign-hanging",
        title: "Signage & Branding",
        description:
            "Professional signage, shop boards and visual branding solutions for businesses."
    },

    {
        icon: "fa-wand-magic-sparkles",
        title: "Custom Printing",
        description:
            "Personalized printing solutions created around your unique requirements."
    }

];


const servicesGrid = document.getElementById("servicesGrid");

services.forEach((service, index) => {

    const card = document.createElement("div");

    card.className = "service-card reveal";

    card.style.transitionDelay = `${index * 80}ms`;

    card.innerHTML = `

        <div class="service-icon">
            <i class="fa-solid ${service.icon}"></i>
        </div>

        <h3>${service.title}</h3>

        <p>
            ${service.description}
        </p>

    `;

    servicesGrid.appendChild(card);

});


/* ================= DYNAMIC FAQ ================= */

const faqData = [

    {
        question: "What printing services do you offer?",
        answer:
            "We provide business cards, brochures, flyers, banners, posters, packaging, signage, branding materials and customized printing."
    },

    {
        question: "How quickly can you complete my order?",
        answer:
            "Standard orders are usually completed within a few working days. Rush printing can also be arranged depending on the project."
    },

    {
        question: "Can I request custom sizes and designs?",
        answer:
            "Absolutely. We support custom sizes, materials, finishes and designs based on your requirements."
    },

    {
        question: "Do you provide design support?",
        answer:
            "Yes. Our creative team can help refine your artwork or create a professional design from scratch."
    },

    {
        question: "Can I get a quotation before ordering?",
        answer:
            "Yes. Simply submit the enquiry form with your requirements and our team will provide a quotation."
    }

];


const faqContainer = document.getElementById("faqContainer");

faqData.forEach((faq, index) => {

    const item = document.createElement("div");

    item.className = "faq-item";

    item.innerHTML = `

        <button class="faq-question">

            <span>${faq.question}</span>

            <i class="fa-solid fa-chevron-down"></i>

        </button>

        <div class="faq-answer">

            <p>${faq.answer}</p>

        </div>

    `;

    faqContainer.appendChild(item);

});


document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

        const currentItem = button.parentElement;

        document.querySelectorAll(".faq-item").forEach(item => {

            if (item !== currentItem) {
                item.classList.remove("active");
            }

        });

        currentItem.classList.toggle("active");

    });

});


/* ================= REVIEWS ================= */

const reviews = [

    {
        text:
            "Printora delivered our complete branding materials beautifully. The print quality was excellent and everything arrived on time.",
        name: "Arun Kumar",
        role: "Business Owner",
        avatar: "AK"
    },

    {
        text:
            "We ordered brochures and visiting cards for our company. The finishing was premium and the team was very professional.",
        name: "Priya S",
        role: "Marketing Manager",
        avatar: "PS"
    },

    {
        text:
            "Excellent service from design to delivery. They understood exactly what we needed and delivered beyond expectations.",
        name: "Rahul M",
        role: "Startup Founder",
        avatar: "RM"
    }

];


let currentReview = 0;

const reviewText = document.getElementById("reviewText");
const reviewName = document.getElementById("reviewName");
const reviewRole = document.getElementById("reviewRole");
const reviewAvatar = document.getElementById("reviewAvatar");
const reviewCard = document.getElementById("reviewCard");


function showReview(index) {

    const review = reviews[index];

    reviewCard.style.opacity = "0";
    reviewCard.style.transform = "translateY(10px)";

    setTimeout(() => {

        reviewText.textContent = `"${review.text}"`;
        reviewName.textContent = review.name;
        reviewRole.textContent = review.role;
        reviewAvatar.textContent = review.avatar;

        reviewCard.style.opacity = "1";
        reviewCard.style.transform = "translateY(0)";

    }, 200);

}


document.getElementById("nextReview").addEventListener("click", () => {

    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0;
    }

    showReview(currentReview);

});


document.getElementById("prevReview").addEventListener("click", () => {

    currentReview--;

    if (currentReview < 0) {
        currentReview = reviews.length - 1;
    }

    showReview(currentReview);

});


showReview(currentReview);


/* ================= AUTO REVIEW SLIDER ================= */

setInterval(() => {

    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0;
    }

    showReview(currentReview);

}, 6000);


/* ================= SCROLL REVEAL ================= */

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


/* ================= ENQUIRY FORM ================= */

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");


enquiryForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();


    if (!name || !phone || !service || !message) {

        formStatus.textContent = "Please fill in all the fields.";
        formStatus.style.color = "#e53935";

        return;

    }


    const whatsappMessage =
        `Hello Printora,%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Service: ${encodeURIComponent(service)}%0A` +
        `Requirement: ${encodeURIComponent(message)}`;


    formStatus.textContent = "Opening WhatsApp...";
    formStatus.style.color = "#16a34a";


    setTimeout(() => {

        window.open(
            `https://wa.me/919876543210?text=${whatsappMessage}`,
            "_blank"
        );

        enquiryForm.reset();

    }, 600);

});


/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 15px 40px rgba(0,0,0,.10)";

    } else {

        navbar.style.boxShadow =
            "0 10px 40px rgba(0,0,0,.06)";

    }

});