// =========================
// Smooth scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// =========================
// Small greeting animation
// =========================

const hello = document.querySelector(".hello");

setTimeout(() => {
    hello.style.transition = "0.8s";
    hello.style.opacity = "1";
}, 300);


// =========================
// Interest card animation
// =========================

const cards = document.querySelectorAll(".interest-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});


cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "0.7s ease";

    observer.observe(card);

});
