/**
 * Functie voor de navigatie op mobiel
 */
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // Als je op de hamburger klikt
    burger.addEventListener('click', () => {
        // Toggle de zijbalk
        nav.classList.toggle('nav-active');

        // Animatie voor de links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger icoon animatie
        burger.classList.toggle('toggle');
    });
}

/**
 * Sluit het mobiele menu automatisch als je op een link klikt
 */
const closeMenuOnClick = () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const nav = document.querySelector('.nav-links');
    const burger = document.querySelector('.burger');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');

                // Reset animaties
                document.querySelectorAll('.nav-links li').forEach(li => {
                    li.style.animation = '';
                });
            }
        });
    });
}

// Uitvoeren van de functies
const init = () => {
    navSlide();
    closeMenuOnClick();
}

init();