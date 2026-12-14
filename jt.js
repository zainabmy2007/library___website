// Mobile Navigation
const menu = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

if (menu && nav) {
    menu.onclick = () => {
        nav.classList.toggle("open");
    };
}

// Book Cards Animation
document.querySelectorAll(".book-card").forEach((card, i) => {
    card.style.transition = "0.4s";

    card.animate(
        [
            { opacity: 0, transform: "translateY(30px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 600, delay: i * 120, fill: "backwards" }
    );

    card.onmouseenter = () => {
        card.style.transform = "translateY(-8px)";
        card.style.boxShadow = "0 12px 25px #0002";
    };

    card.onmouseleave = () => {
        card.style.transform = "translateY(0)";
        card.style.boxShadow = "";
    };
});

// Contact Form
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

if (form && feedback) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!form.checkValidity()) {
            feedback.textContent = "يرجى ملء الحقول بشكل صحيح";
            feedback.style.color = "red";
        } else {
            feedback.textContent = "تم التحقق من رسالتك بنجاح";
            feedback.style.color = "green";
            form.reset();
        }
    });
}

// Page Animation
document.querySelector("main")?.animate(
    [{ opacity: 0 }, { opacity: 1 }],
    { duration: 800 }
);