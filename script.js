// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Optional: Add some interactivity to the gallery
document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', function() {
        // Simple modal or just scroll to top or something
        // For now, just add a class for enlargement
        this.classList.toggle('enlarged');
    });
});

// Add enlarged style dynamically
const style = document.createElement('style');
style.textContent = `
    .gallery img.enlarged {
        transform: scale(1.1);
        z-index: 10;
        position: relative;
    }
`;
document.head.appendChild(style);