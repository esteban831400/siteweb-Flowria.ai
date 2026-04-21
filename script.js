document.addEventListener('DOMContentLoaded', () => {
    // Stars generation for Hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const starsContainer = document.createElement('div');
        starsContainer.classList.add('stars-container');
        heroSection.appendChild(starsContainer);

        // Generate 80 stars
        for (let i = 0; i < 80; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            
            // Randomize properties
            // Size: 0.5px to 3px
            const size = Math.random() * 2.5 + 0.5; 
            // Position: Random across width and height
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            // Animation duration: 2s to 5s
            const duration = Math.random() * 3 + 2; 
            // Delay: Random up to 5s for natural flow
            const delay = Math.random() * 5; 
            
            // Apply styles
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${posX}%`;
            star.style.top = `${posY}%`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            
            // Append star to container
            starsContainer.appendChild(star);
        }
    }
});
