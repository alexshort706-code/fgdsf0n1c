// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once visible
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Simple Parallax for background shapes based on mouse movement
    const shape1 = document.querySelector('.shape-1');
    const shape2 = document.querySelector('.shape-2');

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        if (shape1 && shape2) {
            shape1.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
            shape2.style.transform = `translate(${x * -40}px, ${y * -40}px)`;
        }
    });
});
